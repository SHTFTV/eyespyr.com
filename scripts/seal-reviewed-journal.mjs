import { createCipheriv, randomBytes, createECDH, hkdfSync } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [input, keyFile, directory, mode] = process.argv.slice(2);
if (!input || !keyFile || !directory) throw new Error('Use: seal-reviewed-journal.mjs input key-file output-directory');
const material = readFileSync(keyFile, 'utf8').trim();
const publicKey = material.startsWith('p256:') ? Buffer.from(material.slice(5), 'base64') : null;
if (!publicKey && !/^[a-f\d]{64}$/.test(material)) throw new Error('Expected journal public key or legacy key');
if (mode && mode !== '--catch-up') throw new Error('Unknown release mode');
const now = Date.now();
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Vancouver' });
const entries = JSON.parse(readFileSync(input, 'utf8'));

mkdirSync(directory, { recursive: true });
const existing = readdirSync(directory).filter(name => /^eyespyr-\d{3}\.sealed\.json$/.test(name));
const scheduled = new Set(existing.map(name => name.slice(0, -'.sealed.json'.length)));
const earlier = existing.map(name => Date.parse(JSON.parse(readFileSync(join(directory, name), 'utf8')).publishedAt));
if (earlier.some(time => !Number.isFinite(time))) throw new Error('The existing release schedule contains an invalid date');
const last = earlier.length ? Math.max(...earlier) : null;
let previous = null;
let index = 0;
for (const { id, publishedAt, article, imageBase64 } of entries) {
  const scheduledFor = Date.parse(publishedAt);
  if (!/^eyespyr-\d{3}$/.test(id) || article.campaignId !== id || article.publishedAt !== publishedAt ||
      scheduled.has(id) || !Number.isFinite(scheduledFor) ||
      (previous !== null && scheduledFor - previous !== 14_400_000) ||
      (previous === null && last !== null && scheduledFor - last < 14_400_000)) {
    throw new Error('Invalid campaign entry or four-hour spacing');
  }
  previous = scheduledFor;
  scheduled.add(id);
  // The immutable slot controls availability. Late issues carry their actual release date.
  if (mode === '--catch-up' && scheduledFor <= now) {
    const release = new Date(now - entries.length + index);
    article.publishedAt = release.toISOString();
    article.date = day.format(release);
  }
  index++;
  const sender = createECDH('prime256v1');
  if (publicKey) sender.generateKeys();
  const key = publicKey ? Buffer.from(hkdfSync("sha256", sender.computeSecret(publicKey), "EyeSpyR", "journal/packet/v2/" + id, 32)) : Buffer.from(material, 'hex');
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(`eyespyr-journal-v1\n${id}\n${publishedAt}`));
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify({ article, imageBase64 })), cipher.final()]);
  const data = { id, publishedAt, iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), ciphertext: ciphertext.toString('base64') };
  if (publicKey) data.ephemeralPublicKey = sender.getPublicKey("base64", "compressed");
  writeFileSync(join(directory, `${id}.sealed.json`), `${JSON.stringify(data)}\n`, { flag: 'wx' });
}
console.log(`Sealed ${entries.length} approved journal entries.`);
