"""Export exact release candidates using the site's existing review gate."""

import argparse
import base64
from datetime import datetime, timedelta, timezone
import importlib.util
import json
from pathlib import Path
import re
from zoneinfo import ZoneInfo


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--queue', type=Path, required=True)
    parser.add_argument('--ready', type=Path, required=True)
    parser.add_argument('--first-release', required=True)
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    validator_file = root / 'scripts/prepare-eyespyr-campaign.py'
    spec = importlib.util.spec_from_file_location('campaign', validator_file)
    campaign = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(campaign)
    first = datetime.fromisoformat(args.first_release.replace('Z', '+00:00'))
    if first.tzinfo is None:
        parser.error('Use an explicit timezone for the first release.')
    ledger = {p['slug'] for p in campaign.read_json(root / campaign.LEDGER)}
    sealed_ids = {p.name.removesuffix('.sealed.json') for p in (root / 'src/content/scheduled-journal').glob('*.sealed.json')}
    journal_sources = [p for pattern in ('*Journal.tsx', '*-journal.ts') for p in (root / 'src/components').glob(pattern)]
    journal_sources.append(root / 'src/content/vault-journal.ts')
    known = '\n'.join(p.read_text() for p in journal_sources)
    entries = []
    for row in campaign.read_queue(args.queue):
        slug = row['slug']
        slot = row['slot']
        if not campaign.FIRST_BATCH_SLOT <= slot <= campaign.LAST_BATCH_SLOT:
            continue
        if row['id'] != f'eyespyr-{slot:03d}':
            raise ValueError(f'Campaign ID and slot differ for {slug}')
        if row['id'] in sealed_ids or slug in ledger or not (args.ready / f'{slug}.json').exists():
            continue
        if re.search(r"['\"]?slug['\"]?\s*:\s*['\"]" + re.escape(slug) + r"['\"]", known):
            raise ValueError(f'{slug} already exists in the journal')
        article, jpeg = campaign.collect_article(row, args.ready)
        release = first + len(entries) * campaign.RELEASE_INTERVAL
        published_at = release.astimezone(timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z')
        article.update(date=release.astimezone(ZoneInfo('America/Vancouver')).date().isoformat(),
                       publishedAt=published_at, image=f'/journal-media/{slug}.jpg', shareImage=f'/journal-media/{slug}.jpg')
        entries.append({'id': row['id'], 'publishedAt': published_at, 'article': article,
                        'imageBase64': base64.b64encode(jpeg.read_bytes()).decode('ascii')})
    if not entries:
        raise ValueError('No reviewed articles were found')
    args.out.write_text(json.dumps(entries, ensure_ascii=False))
    print(json.dumps({'count': len(entries), 'first': entries[0]['publishedAt'], 'last': entries[-1]['publishedAt']}))


if __name__ == '__main__':
    main()
