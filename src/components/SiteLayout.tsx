import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const legacyPages: Record<string, string> = {
  "#about": "/a-propos", "#mission": "/mission", "#gallery": "/galerie",
  "#partners": "/partenaires", "#join": "/nous-rejoindre", "#contact": "/contact",
};

const SiteLayout = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (pathname === "/" && legacyPages[hash]) {
      navigate(legacyPages[hash], { replace: true });
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, navigate]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20"><Outlet /></main>
      <Footer />
    </div>
  );
};

export default SiteLayout;
