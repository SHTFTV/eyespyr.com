import { useLocation } from "@tanstack/react-router";
import { FiveEyesFloat } from "./FiveEyesFloat";
import { type ReactNode } from "react";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
export function SiteLayout({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (location) => location.pathname });
  const showBeta = path === "/";
  const hasFilm = showBeta || path === "/evidence-vault" || path === "/verify-business" || path === "/insurance-brokers";
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">{children}</main>
      {hasFilm ? (
        <div className="vault-assessment"><FiveEyesFloat showBeta={showBeta} /></div>
      ) : <FiveEyesFloat />}
      <SiteFooter />
    </div>
  );
}
