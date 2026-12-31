# Project architecture

- Keep the existing React Router BrowserRouter; use SiteLayout with an Outlet for shared navigation and footer so each association section has its own page without duplicated layout.
- Keep a SPA fallback in root vercel.json for external Vercel deployments so direct page URLs load the existing BrowserRouter; Lovable hosting already supplies this fallback.
