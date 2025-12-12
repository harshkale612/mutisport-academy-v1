import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { duration, motionEasing } from "../utils/motion.js";
import { useTheme } from "../contexts/ThemeContext.jsx";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/sports", label: "Sports" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  const location = useLocation();
  const { theme, cycleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const themeIcon = theme === "theme-light" ? "☀️" : theme === "theme-dark" ? "🌙" : "🎨";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-lg">
      <Container className="flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[rgba(var(--gradient-1),0.9)] to-[rgba(var(--gradient-2),0.9)] text-xl"
            aria-hidden="true"
          >
            🏆
          </span>
          <div className="leading-tight">
            <p className="text-xs uppercase text-[var(--muted)] tracking-[0.35em]">Elite</p>
            <p className="text-lg md:text-xl text-[var(--text)]">Sports Academy</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative rounded-2xl px-4 py-2 font-medium transition-colors ${isActive ? "text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span layoutId="nav-indicator" className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[rgba(var(--gradient-1),1)] to-[rgba(var(--gradient-2),1)]" />
                  ) : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Toggle theme"
            onClick={cycleTheme}
            className="hidden md:inline-flex"
          >
            {themeIcon} Theme
          </Button>
          <Button as={Link} to="/contact" size="sm" className="hidden md:inline-flex">
            Join Programs
          </Button>
          <MobileMenu
            open={menuOpen}
            onToggle={() => setMenuOpen((prev) => !prev)}
            navItems={navItems}
            currentPath={location.pathname}
            cycleTheme={cycleTheme}
            themeIcon={themeIcon}
          />
        </div>
      </Container>
    </header>
  );
}

function MobileMenu({ open, onToggle, navItems: items, currentPath, cycleTheme, themeIcon }) {
  return (
    <div className="relative lg:hidden">
      <Button variant="ghost" size="sm" aria-label="Toggle menu" onClick={onToggle}>
        ☰
      </Button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: duration.base, ease: motionEasing }}
            className="absolute right-0 mt-3 w-72 glass p-4 space-y-3 rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white/70">Navigate</p>
              <Button variant="ghost" size="sm" onClick={cycleTheme}>
                {themeIcon} Theme
              </Button>
            </div>
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onToggle}
                    className={`block rounded-2xl px-3 py-2 text-base font-medium transition ${currentPath === item.to ? "bg-white/10 text-white" : "text-[var(--muted)] hover:text-white"
                      }`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button as={Link} to="/contact" className="w-full" onClick={onToggle}>
              Join Programs
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

