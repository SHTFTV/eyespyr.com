import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Eye, X } from "lucide-react";
import { useEffect, useState } from "react";

export function FiveEyesFloat({ showBeta = false }: { showBeta?: boolean }) {
  const [visible, setVisible] = useState(true);
  const dismissKey = showBeta ? "eyespyr-five-eyes-home-dismissed" : "eyespyr-five-eyes-review-dismissed";

  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem(dismissKey) !== "1");
    } catch {
      // Dismissal still works on the current page without storage.
    }
  }, [dismissKey]);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(dismissKey, "1");
    } catch {
      // The current page is already updated.
    }
  }

  if (!visible) return null;

  return (
    <aside className="eye-beta-card eye-five-float" aria-label="Five Eyes assessment preview">
      <button type="button" className="eye-beta-dismiss" aria-label="Dismiss Five Eyes card" onClick={dismiss}>
        <X size={19} aria-hidden="true" />
      </button>
      <div className="eye-five-float__heading">
        <span className="eye-five-float__symbol"><Eye size={24} strokeWidth={1.75} aria-hidden="true" /></span>
        <div>
          <strong>Five Eyes</strong>
          <span>Assessment preview</span>
        </div>
      </div>
      <Link to="/business-review" hash="five-eyes-assessment">
        See what Five Eyes checks <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
      {showBeta && (
        <Link to="/beta-interest">
          <span className="eye-beta-badge"><span aria-hidden="true" />Beta</span>
          Join early access
        </Link>
      )}
    </aside>
  );
}
