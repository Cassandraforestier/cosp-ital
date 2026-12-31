import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const News = () => (
  <section id="actualites" aria-labelledby="actualites-title" className="bg-card py-16 md:py-20">
    <div className="container mx-auto px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary/20 text-secondary px-4 py-2 rounded-full text-sm font-bold mb-4">
            La vie de l’association
          </span>
          <h2 id="actualites-title" className="font-display text-3xl md:text-4xl text-foreground">
            Nos <span className="text-primary">actualités</span>
          </h2>
        </div>
        <article className="bg-gradient-warm rounded-3xl border border-border p-6 md:p-10 shadow-card">
          <div className="flex flex-wrap items-center gap-3 mb-5 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary rounded-full px-4 py-2">
              <MapPin aria-hidden="true" className="w-4 h-4" /> Valence · Drôme
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <CalendarDays aria-hidden="true" className="w-4 h-4" />
              <time dateTime="2026-12-19">19 décembre 2026</time>
            </span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">
            Un nouveau pôle à Valence, une première visite au CH de Valence
          </h3>
          <div className="text-muted-foreground leading-relaxed space-y-4 max-w-3xl">
            <p>
              Cosp’ital grandit ! Nous avons récemment ouvert un pôle de cosplayeurs à Valence,
              dans la Drôme. Notre aventure se poursuit désormais dans les Alpes-Maritimes et à Valence.
            </p>
            <p>
              Le 19 décembre 2026, ce nouveau pôle a effectué sa première visite au centre
              hospitalier de Valence. Une nouvelle étape pour partager notre passion du cosplay
              et apporter de la magie à l’hôpital.
            </p>
          </div>
          <Link to="/nous-rejoindre" className="mt-6 inline-flex items-center gap-2 text-primary font-bold underline underline-offset-4 hover:text-primary/80 transition-colors">
            <Sparkles aria-hidden="true" className="w-5 h-5" /> Rejoignez-nous à Valence ou dans les Alpes-Maritimes
          </Link>
        </article>
      </div>
    </div>
  </section>
);

export default News;