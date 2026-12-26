import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SiteLayout from "./components/SiteLayout";
import AboutPage from "./pages/AboutPage";
import MissionPage from "./pages/MissionPage";
import GalleryPage from "./pages/GalleryPage";
import PartnersPage from "./pages/PartnersPage";
import JoinPage from "./pages/JoinPage";
import ContactPage from "./pages/ContactPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/mission" element={<MissionPage />} />
            <Route path="/galerie" element={<GalleryPage />} />
            <Route path="/partenaires" element={<PartnersPage />} />
            <Route path="/nous-rejoindre" element={<JoinPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
