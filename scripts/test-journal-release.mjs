import { strict as assert } from "node:assert";
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { stripTypeScriptTypes } from "node:module";
import { test } from "node:test";

test("legacy and public-key releases share one clock, including recovery after missed slots", async () => {
  const root = mkdtempSync(join(tmpdir(), "journal-test-"));
  const dir = join(root, "queue");
  mkdirSync(dir);
  const key = randomBytes(32).toString("hex");
  process.env.EYESPYR_JOURNAL_RELEASE_KEY = key;
  const run = (id, time, material) => {
    const publishedAt = new Date(time).toISOString();
    const item = {id, publishedAt, article:{campaignId:id, slug:id, publishedAt,title:"A & B",description:"<guide>"},imageBase64:"YWJj"};
    writeFileSync(join(root,"in"), JSON.stringify([item]));
    writeFileSync(join(root,"key"),material);
    execFileSync(process.execPath, ["scripts/seal-reviewed-journal.mjs",join(root,"in"),join(root,"key"),dir,"--catch-up"],{stdio:"pipe"});
  };
  const server = async () => {
    const entries = readdirSync(dir).map(x=>JSON.parse(readFileSync(join(dir,x))));
    const src = readFileSync("src/lib/scheduled-journal.server.ts","utf8")
      .replace('import "@tanstack/react-start/server-only";','')
      .replace(/const paths = import\.meta\.glob[\s\S]*?\n\}\);/, "const paths: SealedPost[] = "+JSON.stringify(entries)+";");
    return import("data:text/javascript;base64,"+Buffer.from(stripTypeScriptTypes(src)).toString("base64"));
  };
  const now=Date.now(), step=14400000;
  run("eyespyr-002",now-2*step-60000,key);
  const old=await server();
  assert.equal(old.journalPublicationStatus().overdue,2);
  assert.equal(old.journalPublicationStatus().state,"empty");
  const pub="p256:"+old.journalPublicationStatus().sealingPublicKey;
  run("eyespyr-003",now-step-60000,pub);
  run("eyespyr-004",now-60000,pub);
  run("eyespyr-005",now+step-60000,pub);
  const site=await server();
  assert.equal(site.journalPublicationStatus().overdue,0);
  assert.equal(site.journalPublicationStatus().queued,1);
  assert.equal(site.journalPublicationStatus().released,3);
  assert.ok(Date.parse(site.releasedJournalArticle("eyespyr-004").publishedAt)>=now-5);
  assert.equal(site.releasedJournalArticle("eyespyr-005"),null);
  assert.equal(site.scheduledJournalImage("eyespyr-005").status,404);
  assert.equal(site.scheduledJournalImage("eyespyr-003").status,200);
  assert.equal(site.releasedJournalCards()[0].slug,"eyespyr-004");
  assert.match(site.journalFeed(), /A &amp; B/);
  assert.match(site.journalFeed(), /&lt;guide&gt;/);
  assert.doesNotMatch(site.journalFeed(), /eyespyr-005/);
  assert.equal(site.journalFeed().match(/<item>/g).length,3);
  assert.throws(()=>run("eyespyr-004",now+2*step-60000,pub));
});
