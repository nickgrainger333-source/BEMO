"use client";

import { Mail, ExternalLink } from "lucide-react";
import { BemoLogo } from "./BemoLogo";

const links = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQs", href: "#faqs" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Security", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer
      style={{
        background: "#F1F5FD",
        borderTop: "1px solid rgba(164,190,234,0.4)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">

        {/* Top row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand column — spans 2 */}
          <div className="lg:col-span-2 space-y-5">
            <BemoLogo size="md" />
            <p className="text-sm text-sapphire-600 leading-relaxed max-w-xs">
              The connected operations platform for nonprofit teams. Clarity,
              momentum, and mission alignment — in one place.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BeMo on X (Twitter)"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-sapphire-500 hover:text-primary transition-colors"
                style={{
                  background: "#fff",
                  border: "1px solid #C8D9F3",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#E9F0FA";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#7EA3E0";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#fff";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#C8D9F3";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H3l8.058-8.26L3 2.25h6.617l4.21 5.523 5.417-5.523z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BeMo on LinkedIn"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-sapphire-500 hover:text-primary transition-colors"
                style={{
                  background: "#fff",
                  border: "1px solid #C8D9F3",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#E9F0FA";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#7EA3E0";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#fff";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#C8D9F3";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="mailto:hello@bemointel.ai"
                aria-label="Email BeMo"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-sapphire-500 hover:text-primary transition-colors"
                style={{
                  background: "#fff",
                  border: "1px solid #C8D9F3",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#E9F0FA";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#7EA3E0";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#fff";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "#C8D9F3";
                }}
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h5 className="text-xs font-bold tracking-widest uppercase text-sapphire-400 mb-4">
                {group}
              </h5>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-sapphire-600 hover:text-primary transition-colors duration-150 flex items-center gap-1"
                    >
                      {item.label}
                      {item.href === "#" && (
                        <ExternalLink size={10} className="text-sapphire-400" aria-hidden />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(164,190,234,0.4)", paddingTop: 24 }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-sapphire-400">
              © 2026 BeMo Intel Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-1.5 text-xs text-sapphire-500 font-medium"
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#4CBB17",
                    display: "inline-block",
                    boxShadow: "0 0 0 2px rgba(76,187,23,0.2)",
                  }}
                />
                All systems operational
              </span>
              <span className="text-sapphire-300 text-xs">·</span>
              <a href="#" className="text-xs text-sapphire-400 hover:text-primary transition-colors">
                Status page
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

