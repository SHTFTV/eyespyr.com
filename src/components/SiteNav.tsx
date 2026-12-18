import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Wordmark } from "./EyeMark";

const links = [
  { to: "/evidence-vault", label: "Vault" },
  { to: "/trust-layer", label: "AEO & Authority" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/transparency", label: "Transparency" },
  { to: "/network", label: "Industries" },
  { to: "/where-we-come-from", label: "Our Story" },
  { to: "/pricing", label: "Access" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="eye-site-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        event.currentTarget.querySelector<HTMLButtonElement>(".eye-menu-button")?.focus();
      }
    }}>
      <div className="eye-nav-inner">
        <Link to="/" aria-label="EyeSpyR home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <button type="button" className="eye-menu-button" aria-expanded={open}
          aria-controls="eye-navigation" aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="eye-navigation" aria-label="Main navigation" data-open={open}>
          {links.map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              activeProps={{ "aria-current": "page" }}>{label}</Link>
          ))}
          <Link to="/verify-business" className="acid-btn" onClick={() => setOpen(false)}>
            Free checklist
          </Link>
        </nav>
      </div>
    </header>
  );
}
