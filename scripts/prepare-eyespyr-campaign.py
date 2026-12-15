"""Prepare one approved EyeSpyR journal article in an isolated Git checkout."""

import argparse
import hashlib
import json
import re
import shutil
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
WORD = re.compile(r"\b[\w]+(?:['’][\w]+)*\b", re.UNICODE)
LEDGER = Path("src/components/campaign-journal.json")
FIRST_BATCH_SLOT = 2
BATCH_SIZE = 50
LAST_BATCH_SLOT = FIRST_BATCH_SLOT + BATCH_SIZE - 1
RELEASE_INTERVAL = timedelta(hours=4)


def read_json(path):
    return json.loads(path.read_text())


def read_queue(path):
    rows = [json.loads(line) for line in path.read_text().splitlines() if line.strip()]
    for key in ("id", "slug", "slot"):
        values = [row.get(key) for row in rows]
        if any(value is None for value in values) or len(set(values)) != len(values):
            raise ValueError(f"Queue contains a missing or duplicate {key}")
    for row in rows:
        if not isinstance(row["slug"], str) or not SLUG.fullmatch(row["slug"]):
            raise ValueError(f"Invalid queue slug: {row['slug']}")
        if not isinstance(row["slot"], int) or row["slot"] <= 0:
            raise ValueError(f"Invalid queue slot: {row['slot']}")
    return sorted(rows, key=lambda row: row["slot"])


def https_url(value):
    if not isinstance(value, str):
        return False
    link = urlsplit(value)
    return link.scheme == "https" and bool(link.hostname) and not any(
        (link.username, link.password)
    )


def jpeg_dimensions(raw):
    if not raw.startswith(b"\xff\xd8"):
        raise ValueError("Featured image is not a JPEG")
    i = 2
    while i + 4 <= len(raw) and raw[i] == 255:
        while i < len(raw) and raw[i] == 255:
            i += 1
        marker = raw[i]
        i += 1
        if marker in (0xD9, 0xDA):
            break
        length = int.from_bytes(raw[i:i + 2], "big")
        if length < 2 or i + length > len(raw):
            break
        if marker in (0xC0, 0xC1, 0xC2, 0xC3):
            h = int.from_bytes(raw[i + 3:i + 5], "big")
            w = int.from_bytes(raw[i + 5:i + 7], "big")
            return w, h
        i += length
    raise ValueError("Featured image does not expose valid JPEG dimensions")


def collect_article(row, ready_dir):
    packet = ready_dir / f"{row['slug']}.json"
    if not packet.is_file():
        raise ValueError("No completed editorial review and media packet")
    reviewed = read_json(packet)
    if reviewed.get("id") != row["id"] or reviewed.get("slug") != row["slug"]:
        raise ValueError("Review packet does not match the Drive queue entry")
    review = reviewed.get("review", {})
    owner_batch = (FIRST_BATCH_SLOT <= row["slot"] <= LAST_BATCH_SLOT
                   and reviewed.get("approvalBasis") == "owner-remade-2026-12-13")
    if not owner_batch:
        if review.get("status") != "approved" or not review.get("reviewedAt") or not review.get("checks"):
            raise ValueError("Editorial review remains open")
        if not all(check.get("result") == "passed" and check.get("note") for check in review["checks"]):
            raise ValueError("An editorial check remains unresolved")
    article = reviewed["article"]
    for key in ("title", "description"):
        if not isinstance(article.get(key), str) or not article[key].strip():
            raise ValueError(f"Article {key} is missing")
    sections = article["sections"]
    if not all(
        isinstance(x, list) and len(x) == 2 and all(isinstance(s, str) and s.strip() for s in x)
        for x in sections
    ):
        raise ValueError("Article sections need a heading and body text")
    if sum(len(WORD.findall(text)) for _, text in sections) < 2000:
        raise ValueError("Article needs 2,000 substantive body words")
    sources = article["sources"]
    if not sources or any(not https_url(s.get("url")) or not s.get("title") for s in sources):
        raise ValueError("Article requires named primary source links")
    for faq in article.get("faq", []):
        if not faq.get("question") or not faq.get("answer"):
            raise ValueError("FAQ item has no question or answer")

    media = reviewed["image"]
    for key in ("alt", "credit", "rightsEvidence", "sha256"):
        if not isinstance(media.get(key), str) or not media[key].strip():
            raise ValueError(f"Image {key} is missing")
    if media.get("rightsStatus") not in ("original-generated", "original-commissioned", "verified-license"):
        raise ValueError("Image publication rights are unverified")
    if media["rightsStatus"] == "original-generated" and "illustration" not in media["credit"].lower():
        raise ValueError("The generated illustration needs a visible editorial credit")
    source_image = ready_dir / f"{row['slug']}.jpg"
    raw = source_image.read_bytes()
    if hashlib.sha256(raw).hexdigest() != media["sha256"]:
        raise ValueError("The featured image differs from the reviewed asset")
    width, height = jpeg_dimensions(raw)
    if (width, height) not in ((1200, 630), (1600, 900)):
        raise ValueError("Featured image must match the journal's 1200 × 630 or 1600 × 900 JPEG layouts")
    return {
        "slug": row["slug"],
        "title": article["title"],
        "description": article["description"],
        "image": f"/journal/{row['slug']}.jpg",
        "shareImage": f"/journal/{row['slug']}.jpg",
        "imageWidth": width, "imageHeight": height,
        "imageAlt": media["alt"],
        "imageCredit": media["credit"],
        "sections": sections,
        "faq": article.get("faq", []),
        "sources": sources,
        "campaignId": row["id"],
    }, source_image


def report(repo, queue_path, ready_dir, now, write, last_live_at=None):
    rows = read_queue(queue_path)
    batch = [row for row in rows if FIRST_BATCH_SLOT <= row["slot"] <= LAST_BATCH_SLOT]
    if len(batch) != BATCH_SIZE or any(row["id"] != f"eyespyr-{row['slot']:03d}" for row in batch):
        raise ValueError("The 50-post batch must match EyeSpyR campaign IDs 002 through 051")
    ledger_path = repo / LEDGER
    ledger = read_json(ledger_path)
    ids = {post["campaignId"] for post in ledger}
    slugs = {post["slug"] for post in ledger}
    if len(ids) != len(ledger) or len(slugs) != len(ledger):
        raise ValueError("Canonical production ledger contains duplicate article IDs or slugs")
    all_journal_refs = "\n".join(
        path.read_text() for path in sorted((repo / "src/components").glob("*Journal.tsx"))
    )
    for path in sorted((repo / "src/components").glob("*-journal.ts")):
        all_journal_refs += "\n" + path.read_text()

    release_hour = now.astimezone(timezone.utc).strftime("%Y-%m-%dT%HZ")
    result = {
        "queueCount": len(rows),
        "ledgerCount": len(ledger),
        "batchCount": len(batch),
        "batchStagedCount": sum(row["id"] in ids for row in batch),
        "releaseHour": release_hour,
        "published": False,
        "blocked": [],
    }
    if result["batchStagedCount"] == BATCH_SIZE:
        return {**result, "status": "campaign-batch-complete"}
    if any(post.get("releaseHour") == release_hour for post in ledger):
        return {**result, "status": "hour-already-staged"}
    if ledger:
        if last_live_at is None:
            return {**result, "status": "awaiting-latest-production-proof"}
        if last_live_at.tzinfo is None or last_live_at > now:
            raise ValueError("Latest verified production timestamp must be a past timezone-aware instant")
        next_release = last_live_at + RELEASE_INTERVAL
        if now < next_release:
            return {
                **result,
                "status": "four-hour-production-cooldown",
                "nextReleaseAt": next_release.astimezone(timezone.utc).isoformat(),
            }

    for row in batch:
        slug = row["slug"]
        if row["id"] in ids or slug in slugs:
            continue
        if re.search(r"""['"]?slug['"]?\s*:\s*['"]""" + re.escape(slug) + r"""['"]""", all_journal_refs):
            result["blocked"].append({"id": row["id"], "reason": "Slug exists in the retained native journal"})
            continue
        try:
            entry, source_image = collect_article(row, ready_dir)
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
            result["blocked"].append({"id": row["id"], "reason": str(exc)})
            continue
        entry.update(
            date=now.astimezone(ZoneInfo("America/Vancouver")).date().isoformat(),
            preparedAt=now.astimezone(timezone.utc).isoformat(),
            releaseHour=release_hour,
        )
        dest = Path(f"public/journal/{slug}.jpg")
        if (repo / dest).exists():
            result["blocked"].append({"id": row["id"], "reason": "Article would overwrite a retained image"})
            continue
        prepared = {
            **result,
            "status": "staged" if write else "eligible",
            "candidate": {"id": row["id"], "slot": row["slot"], "slug": slug},
            "files": [str(LEDGER), str(dest)],
        }
        if write:
            (repo / dest).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source_image, repo / dest)
            try:
                sibling = ledger_path.with_suffix(".pending")
                sibling.write_text(json.dumps([entry, *ledger], ensure_ascii=False, indent=2) + "\n")
                sibling.replace(ledger_path)
            except OSError:
                (repo / dest).unlink(missing_ok=True)
                raise
        return prepared

    return {**result, "status": "no-approved-article"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, type=Path)
    parser.add_argument("--queue", required=True, type=Path)
    parser.add_argument("--ready", required=True, type=Path)
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--last-live-at", help="Exact previous campaign Vercel ready timestamp, ISO 8601")
    args = parser.parse_args()
    try:
        last_live = datetime.fromisoformat(args.last_live_at.replace("Z", "+00:00")) if args.last_live_at else None
        result = report(args.repo, args.queue, args.ready, datetime.now(timezone.utc), args.write, last_live)
    except (ValueError, OSError, TypeError) as exc:
        print(json.dumps({"status": "invalid-queue-or-checkout", "error": str(exc)}))
        sys.exit(1)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
