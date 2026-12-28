import type { ReactNode } from "react";

const buttonBase =
  "inline-flex min-h-[50px] items-center rounded-md px-6 font-semibold no-underline box-border";

const buttonStyles = {
  // White button on the blue intro
  light: "bg-white text-brand-dark hover:bg-on-brand hover:text-brand-dark",
  // White outline on the blue intro
  outline: "border border-white text-white hover:bg-white/10 hover:text-white",
  // Blue button on the light page
  solid: "bg-brand text-white hover:bg-brand-dark hover:text-white",
};

export function ButtonLink({
  href,
  variant,
  download,
  children,
}: {
  href: string;
  variant: keyof typeof buttonStyles;
  /** File name to save as. Set it to download the file instead of opening it. */
  download?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} download={download} className={`${buttonBase} ${buttonStyles[variant]}`}>
      {children}
    </a>
  );
}

/** A dashed box for text Dana still has to give. It shows on the page so it can't be missed. */
export function Placeholder({ children, small = false }: { children: ReactNode; small?: boolean }) {
  return small ? (
    <span className="rounded-md border border-dashed border-white px-2.5 py-0.5 whitespace-nowrap text-white">
      {children}
    </span>
  ) : (
    <span className={`${buttonBase} border border-dashed border-white text-white`}>{children}</span>
  );
}

export const sectionTitle =
  "m-0 text-[clamp(32px,4vw,46px)] leading-[1.1] font-bold tracking-[-0.025em]";
