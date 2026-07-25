import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import MobileMenu from "./MobileMenu.jsx";
import { primaryNav } from "../../data/nav.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 border-b transition-[background-color,border-color,backdrop-filter,padding] duration-500 ${
        scrolled ? "border-border bg-bg/72 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="flex items-center" aria-label="VANTA — home" onClick={() => setMenuOpen(false)}>
          <Logo />
        </NavLink>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {primaryNav
            .filter((item) => item.path !== "/")
            .map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-1 text-sm transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                    isActive
                      ? "text-text after:right-0"
                      : "text-text-secondary after:right-full hover:text-text hover:after:right-0"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/apply" variant="accent">
            Apply to VANTA
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </Container>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
