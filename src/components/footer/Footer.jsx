import Logo from "@/components/ui/Logo";

import { footerContent, footerLinks } from "../../../data/footer";
import { navigationItems } from "../../../data/navigation";

const linkClassName =
  "text-sm leading-7 text-foreground-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-[80rem] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24 xl:px-20">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo priority={false} />
            <p className="mt-7 text-3xl font-normal tracking-[-0.035em] text-foreground">
              {footerContent.brandName}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-foreground-muted sm:text-base">
              {footerContent.phrase}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-foreground-muted">
              Explore
            </p>
            <ul className="mt-5 space-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClassName}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-foreground-muted">
              Connect
            </p>
            <ul className="mt-5 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className={linkClassName}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-[0.65rem] uppercase tracking-[0.18em] text-foreground-muted sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {footerContent.brandName}. All rights
            reserved.
          </p>
          <p>{footerContent.descriptor}</p>
        </div>
      </div>
    </footer>
  );
}
