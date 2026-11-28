import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes, type Location } from "react-router-dom";
import { InitialLoader } from "./components/layout/InitialLoader";
import { RouteTransition } from "./components/layout/RouteTransition";
import { RootLayout } from "./layouts/RootLayout";


import { HomePage } from "./pages/HomePage";


const WorkPage = lazy(() => import("./pages/WorkPage").then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage").then((m) => ({ default: m.ProjectDetailPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

function AppRoutes({ location }: { location?: Location }) {
  return (
    <Suspense fallback={null}>
    <Routes location={location}>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="work/:slug" element={<ProjectDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <RouteTransition renderRoutes={(location) => <AppRoutes location={location} />} />
      <InitialLoader />
    </BrowserRouter>
  );
}
