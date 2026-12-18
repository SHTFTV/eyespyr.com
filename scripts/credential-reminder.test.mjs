import assert from "node:assert/strict";
import test from "node:test";
import { credentialCalendar, reviewDate } from "../src/lib/credential-reminder.ts";

test("calendar reminders use local dates, including across leap days", () => {
  const now = new Date(2027, 0, 1, 23, 55);
  assert.equal(reviewDate("2027-01-31", 30, now), "2027-01-01");
  assert.equal(reviewDate("2027-01-30", 30, now), null);
  assert.equal(reviewDate("2028-03-01", 1, now), "2028-02-29");
  assert.equal(reviewDate("2028-03-16", 14, now), "2028-03-02");
  assert.equal(reviewDate("2027-02-29", 1, now), null);
  assert.equal(reviewDate("2027-01-31", -1, now), null);
  assert.equal(reviewDate("", 1, now), null);
});

test("download contains one private all-day event, with escaped and folded values", () => {
  const text = credentialCalendar("Liability, contractors; fleet\r\nATTENDEE:example".repeat(5), "Renewal", "2096-03-01", 1);
  assert.ok(text);
  assert.match(text, /DTSTART;VALUE=DATE:20960229\r\nDURATION:P1D/);
  assert.match(text, /CLASS:PRIVATE/);
  assert.match(text, /Renewal date: 2096-03-01/);
  assert.doesNotMatch(text, /^ATTENDEE:/m);
  assert.equal(text.split("BEGIN:VEVENT").length, 2);
  for (const line of text.split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75);
  assert.equal(credentialCalendar("Trade licence", "Expiry", "2096-03-01\r\nEND:VEVENT", 7), null);
});
