import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CarpetCalculatorPage } from "./pages/CarpetCalculatorPage";

function VisualizerLoading() {
  return createElement(
    "main",
    { className: "viz-page viz-route-loading", "aria-busy": true },
    "Opening the room studio…",
  );
}

const loadVisualizerPage = async () => {
  const { VisualizerPage } = await import("./pages/VisualizerPage");
  return { Component: VisualizerPage };
};

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "collections", Component: CollectionsPage },
      { path: "services", Component: ServicesPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "visualize", lazy: loadVisualizerPage, HydrateFallback: VisualizerLoading },
      { path: "visualizer", lazy: loadVisualizerPage, HydrateFallback: VisualizerLoading },
      { path: "carpet-calculator", Component: CarpetCalculatorPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
