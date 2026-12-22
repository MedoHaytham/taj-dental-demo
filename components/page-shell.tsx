import type { ReactNode } from "react";
import { SiteHeader, type NavKey } from "./site-header";

/** إطار الصفحة: الهيدر (مع تحديد القسم الحالي) ثم المحتوى في main */
export function PageShell({ active, children }: { active?: NavKey; children: ReactNode }) {
  return (
    <>
      <SiteHeader active={active} />
      <main>{children}</main>
    </>
  );
}
