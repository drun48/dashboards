"use client";

import { navigation } from "@/shared/config/navigation";
import { SidebarTheme } from "./theme";
import LayoutLink from "./LayoutLink";
import Logo from "../assets/Logo.svg";
import CollapseIcon from "../assets/collapse-left-svgrepo-com.svg";
import { useState } from "react";

export function Sidebar() {
  const [isCollapsed, setCollapsed] = useState(false);

  const theme = SidebarTheme({ collapsed: isCollapsed });
  return (
    <aside className={theme.base()}>
      <div className={theme.wrapperLogoNavigation()}>
        <CollapseIcon
          onClick={() => setCollapsed(!isCollapsed)}
          className={theme.collapseIcon()}
        />
        <div className={theme.logoContainer()}>
          <Logo />
          <h1 className={theme.title()}>Dashboard</h1>
        </div>
        <div className={theme.wrapperNavigation()}>
          <h3 className={theme.titleNavigation()}>РАБОЧЕЕ ПРОСТРАНСТВО</h3>
          {navigation.map(({ icon: Icon, title, link }) => (
            <LayoutLink
              key={link}
              link={link}
              title={title}
              icon={<Icon />}
              isCollapsed={isCollapsed}
            />
          ))}
        </div>
        <div></div>
      </div>
    </aside>
  );
}
