import { Link } from "react-router-dom";
import { Heart, Instagram } from "lucide-react";
import logo from "@/assets/logo-cospital.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src={logo} alt="Cosp'ital" className="h-16 w-auto" />
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/association_cospital/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary/20 hover:bg-primary/30 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-primary-foreground" />
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8 text-primary-foreground/90 text-sm">
            <div>
              <h2 className="font-display text-lg mb-3">Association Cosp'ital</h2>
              <p className="mb-2">RNA : W061017251</p>
              <p className="font-bold mb-1">Siège social</p>
              <address className="not-italic leading-relaxed">
                Résidence Le Liszt, Bâtiment B1, Escalier 1,<br />
                37 Avenue du Châtaignier, 06600 Antibes
              </address>
            </div>
            <div className="md:text-right">
              <Link to="/contact" className="inline-block underline underline-offset-4 mb-4">Nous contacter</Link><br />
              <a
                href="https://www.helloasso.com/associations/cosp-ital/formulaires/2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-6 py-3 font-bold hover:bg-primary/90 transition-colors"
              >
                <Heart className="w-4 h-4" /> Faire un don
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-muted-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <p className="text-muted-foreground/80 text-sm">
                © {new Date().getFullYear()} Association Cosp'ital. Tous droits
                réservés.
              </p>
              <p className="text-muted-foreground/80 text-sm flex items-center gap-1">
                Fait avec{" "}
                <Heart
                  className="w-4 h-4 text-primary inline"
                  fill="currentColor"
                />{" "}
                dans les Alpes-Maritimes et à Valence
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
