"use client";

import { useActiveRoute } from "@/shared/hooks/useActiveRoute";
import { LayoutLinkTheme } from "./theme";
import Link from "next/link";

type Props = {
  link: string;
  title: string;
  icon: React.ReactNode;
  isCollapsed?: boolean;
};

export default function LayoutLink({
  link,
  title,
  icon: Icon,
  isCollapsed,
}: Props) {
  const isActive = useActiveRoute(link);
  const theme = LayoutLinkTheme({ collapsed: isCollapsed });

  return (
    <Link
      key={link}
      href={link}
      className={theme.base()}
      data-active={isActive}
    >
      {Icon}
      <p className={theme.title()}>{title}</p>
    </Link>
  );
}
