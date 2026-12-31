import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { User, Code2, Briefcase, FolderGit2, Mail } from "lucide-react";

const items = [
  { to: "/about", key: "about", icon: User },
  { to: "/skills", key: "skills", icon: Code2 },
  { to: "/experience", key: "experience", icon: Briefcase },
  { to: "/projects", key: "projects", icon: FolderGit2 },
  { to: "/contact", key: "contact", icon: Mail },
];

const MobileBottomNav = () => {
  const { t } = useTranslation();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-[var(--bottom-nav-h)] bg-surface border-t border-line flex justify-around"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {items.map(({ to, key, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-2.5 flex-1 font-mono text-[10px] ${
              isActive ? "text-accent" : "text-mist-faint"
            }`
          }
        >
          <Icon size={20} />
          {t(`nav.${key}`)}
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileBottomNav;
