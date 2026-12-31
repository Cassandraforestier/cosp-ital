import { Link } from "react-router-dom";
import { Heart, Instagram, MapPin, ArrowUpRight } from "lucide-react";
import logo from "@/assets/logo-cospital.png";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-footer-background border-t border-secondary/40">
      <div aria-hidden="true" className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />
      <div className="container relative mx-auto px-5 md:px-8">
        <div className="max-w-6xl mx-auto pt-12 md:pt-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] items-start pb-10 md:pb-12">
            <div>
              <Link to="/" aria-label="Cosp'ital — Accueil" className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
                <img src={logo} alt="Cosp'ital" className="h-24 w-auto" />
              </Link>
              <p className="font-display text-xl text-foreground mt-4 mb-3">
                Des costumes, du cœur,<br />
                <span className="text-primary">et beaucoup de sourires.</span>
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                La passion du cosplay au service des enfants hospitalisés.
              </p>
              <p className="flex items-start gap-2 text-sm text-muted-foreground mt-5">
                <MapPin aria-hidden="true" className="w-4 h-4 text-foreground shrink-0 mt-0.5" />
                Alpes-Maritimes & Valence (Drôme)
              </p>
            </div>

            <div className="lg:pt-4">
              <h2 className="font-display text-lg text-foreground mb-5">Association Cosp'ital</h2>
              <span className="inline-block rounded-full bg-secondary/15 px-3 py-1.5 text-xs font-bold text-foreground mb-5">
                RNA : W061017251
              </span>
              <h3 className="text-sm font-bold text-foreground mb-2">Siège social</h3>
              <address className="not-italic text-sm text-muted-foreground leading-7">
                Résidence Le Liszt, Bâtiment B1, Escalier 1,<br />
                37 Avenue du Châtaignier,<br />
                06600 Antibes
              </address>
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-foreground mt-5 hover:text-accent-foreground transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Nous contacter <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 shadow-soft md:col-span-2 lg:col-span-1 lg:mt-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center bg-accent text-accent-foreground w-10 h-10 rounded-2xl">
                  <Heart aria-hidden="true" className="w-5 h-5" />
                </span>
                <h2 className="font-display text-lg text-foreground">Chaque sourire compte</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Ensemble, faisons vivre la magie. Merci de soutenir notre aventure !
              </p>
              <a
                href="https://www.helloasso.com/associations/cosp-ital/formulaires/2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-bold hover:bg-primary/90 transition-colors shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Heart aria-hidden="true" className="w-4 h-4" /> Faire un don
              </a>
              <a
                href="https://www.instagram.com/association_cospital/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold text-foreground mt-5 hover:text-accent-foreground transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Instagram aria-hidden="true" className="w-4 h-4" /> Suivez nos aventures
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="border-t border-border py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Association Cosp'ital. Tous droits réservés.</p>
            <p className="inline-flex items-center gap-1.5">
              Fait avec <Heart aria-label="amour" className="w-3.5 h-3.5 text-primary" fill="currentColor" /> et un peu de magie
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
