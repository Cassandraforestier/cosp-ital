import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import logo from "@/assets/logo-cospital.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/a-propos", label: "À propos" },
    { to: "/mission", label: "Notre mission" },
    { to: "/galerie", label: "Galerie" },
    { to: "/partenaires", label: "Partenaires" },
    { to: "/nous-rejoindre", label: "Nous rejoindre" },
    { to: "/contact", label: "Contact" },
  ];
  const donation = (
    <a
      href="https://www.helloasso.com/associations/cosp-ital/formulaires/2"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold hover:bg-primary/90 transition-colors shadow-soft whitespace-nowrap"
    >
      <Heart className="w-4 h-4" /> Faire un don
    </a>
  );
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex-shrink-0">
            <img src={logo} alt="Cosp'ital Logo" className="h-12 md:h-16 w-auto" />
          </Link>
          <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"}
                className={({ isActive }) => `font-semibold transition-colors text-sm hover:text-primary ${isActive ? "text-primary" : "text-foreground/80"}`}>
                {link.label}
              </NavLink>
            ))}
            {donation}
          </nav>
          <div className="flex xl:hidden items-center gap-3">
            {donation}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground hover:text-primary"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMenuOpen} aria-controls="mobile-navigation">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <nav id="mobile-navigation" aria-label="Navigation mobile"
          className="xl:hidden bg-card border-b border-border px-6 py-4 flex flex-col gap-1 max-h-[calc(100svh-5rem)] overflow-y-auto">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) => `font-semibold py-2 text-lg ${isActive ? "text-primary" : "text-foreground/80"}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
