import { Logo } from "@/components/ui/Logo";
import { Twitter, Send, Globe, Mail } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#hero" },
  { label: "Vision", href: "#about" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Community", href: "#community" },
];

const socialLinks = [
  { icon: Twitter, href: "https://x.com/ai_daddyai", label: "Twitter" },
  { icon: Send, href: "https://t.me/aidaddynews", label: "Telegram" },
  { icon: Globe, href: "https://aidaddy.space/", label: "Website" },
  { icon: Mail, href: "mailto:support@aidaddy.space", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background" role="contentinfo">
      <div className="section-container px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-sm text-white/50">
              Building the future of AI infrastructure on Base Chain.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all hover:border-gold/30 hover:text-gold"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href="mailto:support@aidaddy.space"
              className="mt-4 inline-block text-sm text-white/60 transition-colors hover:text-gold"
            >
              support@aidaddy.space
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/40">
            &copy; 2027 AI.DADDY. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
