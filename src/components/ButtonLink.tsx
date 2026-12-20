import Link from "next/link";
import { ReactNode } from "react";
import { buttonBase, buttonVariants } from "@/components/Button";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  target?: "_blank" | "_self";
  rel?: string;
};

export default function ButtonLink({
  children,
  href,
  variant = "primary",
  external = false,
  target,
  rel,
}: ButtonLinkProps) {
  const className = `${buttonBase} ${buttonVariants[variant]}`;

  if (external) {
    return (
      <a href={href} target={target} rel={rel} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
