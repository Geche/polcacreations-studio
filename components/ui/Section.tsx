import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
  id?: string;
  "aria-label"?: string;
};

export default function Section({
  children,
  className = "",
  as: Tag = "section",
  id,
  "aria-label": ariaLabel,
}: Props) {
  return (
    <Tag id={id} aria-label={ariaLabel} className={`py-[60px] lg:py-[120px] ${className}`}>
      {children}
    </Tag>
  );
}
