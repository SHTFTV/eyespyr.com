import { useId, useState } from "react";
import { credentialCalendar, reviewDate } from "@/lib/credential-reminder";

const control =
  "mt-1 block w-full min-w-0 rounded-md border border-border bg-background px-2 py-2 text-base text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-[color:var(--acid)]";

export function CredentialReminder({ title }: { title: string }) {
  // An unassigned form ID keeps even incomplete native date inputs out of checklist validation.
  const detached = useId();
  const [reason, setReason] = useState("Renewal");
  const [due, setDue] = useState("");
  const [days, setDays] = useState(30);
  const start = reviewDate(due, days);

  function download() {
    const file = credentialCalendar(title, reason, due, days);
    if (!file) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([file], { type: "text/calendar;charset=utf-8" }));
    link.download = "eyespyr-review-" + start + ".ics";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  return (
    <details className="mt-4 text-sm" onChange={(event) => event.stopPropagation()}>
      <summary className="cursor-pointer font-semibold text-[color:var(--acid)]">
        Add a date to my calendar<span className="sr-only"> for {title}</span>
      </summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="min-w-0">
          What’s coming up?
          <select form={detached} className={control} value={reason}
            onChange={(event) => setReason(event.target.value)}>
            <option>Renewal</option>
            <option>Expiry</option>
            <option>Requalification</option>
            <option>Termination</option>
            <option>Cancellation</option>
          </select>
        </label>
        <label className="min-w-0">
          {reason} date
          <input form={detached} type="date" autoComplete="off" className={control}
            value={due} onChange={(event) => setDue(event.target.value)} />
        </label>
        <label className="min-w-0">
          Schedule review
          <select form={detached} className={control} value={days}
            onChange={(event) => setDays(Number(event.target.value))}>
            {[1, 7, 14, 30, 60, 90].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "day" : "days"} before</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status" className="mt-3">
        {start
          ? "Review on " + new Date(start).toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "UTC" })
          : due ? "Choose a later date or a shorter lead time so the review is today or later."
          : "Choose a date to create a one-day calendar event."}
      </p>
      <button type="button" disabled={!start} onClick={download}
        className="mt-3 rounded-md border border-border px-3 py-2 font-semibold disabled:opacity-50 enabled:cursor-pointer">
        Download calendar event (.ics)
      </button>
      <p className="mt-2 text-muted-foreground">
        Open the file in your calendar and set an alert there. EyeSpyR doesn’t save this date or
        monitor the credential.
      </p>
    </details>
  );
}
