import Link from "next/link";
import type { ReactNode } from "react";

const linkStyle = "inline-block py-2.5 font-medium";

/** Page frame shared by the project pages: back link at the top and the bottom. */
export function ProjectShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto box-border max-w-[1120px] px-5 pb-24 leading-[1.6] sm:px-6">
      <header className="py-6">
        <Link href="/" className={linkStyle}>
          Dana Sobh, all work
        </Link>
      </header>
      <main>{children}</main>
      <div className="mt-[72px] border-t border-line pt-7">
        <Link href="/#projects" className={linkStyle}>
          Back to all work
        </Link>
      </div>
    </div>
  );
}

export function ProjectHero({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="flex max-w-[800px] flex-col gap-5 pt-12 pb-14">
      <h1 className="m-0 text-[clamp(38px,4.6vw,56px)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">
        {title}
      </h1>
      <p className="m-0 text-xl text-ink-3">{lead}</p>
    </div>
  );
}

/** Role, product and stack. "Part of" links to the product the feature belongs to. */
export function ProjectFacts({
  facts,
  partOf,
}: {
  facts: { label: string; text: string }[];
  partOf: { title: string; url: string | null };
}) {
  const [role, ...rest] = facts;
  return (
    <div className="flex flex-wrap gap-x-16 gap-y-6 border-y border-line py-6 text-base">
      <Fact label={role.label}>{role.text}</Fact>
      <Fact label="Part of">
        {partOf.url ? <a href={partOf.url}>{partOf.title}</a> : partOf.title}, by Case Resolve Tech
      </Fact>
      {rest.map((f) => (
        <Fact key={f.label} label={f.label}>
          {f.text}
        </Fact>
      ))}
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="text-muted">{label}</div>
      {children}
    </div>
  );
}

export const projectH2 = "m-0 text-[28px] leading-[1.25] font-semibold";

/** Heading on the left, text on the right. Stacks on a phone. */
export function SideSection({
  title,
  children,
  first = false,
}: {
  title: string;
  children: ReactNode;
  first?: boolean;
}) {
  return (
    <section className={`flex flex-wrap gap-x-16 gap-y-4 ${first ? "pt-16" : "pt-[72px]"}`}>
      <h2 className={`${projectH2} flex-[1_1_260px]`}>{title}</h2>
      <div className="min-w-0 flex-[2.2_1_480px] text-ink-2">{children}</div>
    </section>
  );
}
