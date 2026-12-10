import { createServerFn } from "@tanstack/react-start";

export const loadScheduledJournalCards = createServerFn({ method: "GET" }).handler(async () => {
  const { setResponseHeader } = await import("@tanstack/react-start/server");
  const { releasedJournalCards } = await import("./scheduled-journal.server");
  setResponseHeader("Cache-Control", "no-store");
  return releasedJournalCards();
});

export const loadScheduledJournalArticle = createServerFn({ method: "GET" })
  .inputValidator((input: string) => {
    if (typeof input !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input) || input.length > 140) {
      throw new Error("Invalid journal article slug");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    const { releasedJournalArticle } = await import("./scheduled-journal.server");
    setResponseHeader("Cache-Control", "no-store");
    return releasedJournalArticle(data);
  });
