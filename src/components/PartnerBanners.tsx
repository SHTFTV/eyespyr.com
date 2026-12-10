import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function PartnerBanners() {
  return (
    <aside className="eye-partner-banners" aria-label="Project storytelling and marketing">
      <Link className="eye-partner-strip" to="/talc-tv">
        <strong>TALC.tv</strong>
        <span>Bring project photos or clips and explore turning your work into a story you can share.</span>
        <span className="eye-partner-strip__action">Explore TALC <ArrowUpRight size={16} aria-hidden="true" /></span>
      </Link>
      <a className="eye-partner-strip" href="https://www.industryarmymarketing.com/eyespyr">
        <strong>Industry Army Marketing</strong>
        <span>Explore how approved project evidence could support your website, search and AI discovery.</span>
        <span className="eye-partner-strip__action">Explore IAM <ArrowUpRight size={16} aria-hidden="true" /></span>
      </a>
    </aside>
  );
}
