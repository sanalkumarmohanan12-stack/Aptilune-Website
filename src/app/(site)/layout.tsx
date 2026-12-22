import { ViewTransition } from "react";
import { Interactions } from "@/components/motion/interactions";
import { RobotGuide } from "@/components/motion/robot-guide";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SIGN_IN_URL } from "@/lib/brand";

/** Every page of the site: the bar at the top, the page, the footer, and the moving touches. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader signInUrl={SIGN_IN_URL} />
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main>{children}</main>
      </ViewTransition>
      <SiteFooter />
      {/* How far down the story the reader is: a thin coral line along the top. */}
      <div className="read-progress" aria-hidden="true" />
      <Interactions />
      <RobotGuide />
    </>
  );
}
