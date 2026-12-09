import type { ReactNode } from "react";
import { ConsentBox } from "./shell/ConsentBox";
import { MinimalHeader } from "./shell/MinimalHeader";
import { OptinFooter } from "./shell/OptinFooter";
import { SiteFooter } from "./shell/SiteFooter";
import { SiteHeader } from "./shell/SiteHeader";
import { SubscribeBand } from "./shell/SubscribeBand";

/**
 * Page frame shared by the subpages.
 * - "default": full header, newsletter band and footer.
 * - "optin": logo-only header and short footer for landing pages (/free-course/).
 *   A box-less wrapper carries `page--optin theme--light` so the matching
 *   descendant selectors in subpages.css apply.
 */
export function SiteShell({ children, variant = "default" }: { children: ReactNode; variant?: "default" | "optin" }) {
  if (variant === "optin") {
    return (
      <div className="page--optin theme--light" style={{ display: "contents" }}>
        <MinimalHeader />
        {children}
        <OptinFooter />
        <ConsentBox />
      </div>
    );
  }
  return (
    <>
      <SiteHeader />
      {children}
      <SubscribeBand />
      <SiteFooter />
      <ConsentBox />
    </>
  );
}
