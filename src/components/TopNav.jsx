import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const tabs = [
  { to: "/about", key: "about" },
  { to: "/skills", key: "skills" },
  { to: "/experience", key: "experience" },
  { to: "/projects", key: "projects" },
  { to: "/contact", key: "contact" },
];

const TopNav = () => {
  const { t } = useTranslation();

  return (
    <nav className="hidden lg:flex sticky top-0 z-20 gap-0.5 overflow-x-auto no-scrollbar bg-surface border-b border-line px-2">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `flex items-center gap-2 px-[18px] py-[13px] font-mono text-xs whitespace-nowrap border-r border-line-soft relative ${
              isActive ? "text-mist bg-ink" : "text-mist-faint hover:text-mist"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isActive ? "bg-accent" : "bg-current opacity-50"
                }`}
              />
              {t(`nav.${tab.key}`)}
              {isActive && (
                <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-accent" />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default TopNav;
