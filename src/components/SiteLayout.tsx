import { useLocation } from "@tanstack/react-router";
import { FiveEyesFloat } from "./FiveEyesFloat";
import { type ReactNode } from "react";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
export function SiteLayout({ children }: { children: ReactNode }) {
  const showBeta = useLocation({ select: (location) => location.pathname === "/" });
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <FiveEyesFloat showBeta={showBeta} />
    </div>
  );
}
