import GuidesHub from '../pages/guides/GuidesHub';
import GuideArticlePage from '../pages/guides/ArticlePage';
import AboutPage from '../pages/trust/AboutPage';
import RecentJobsPage from '../pages/trust/RecentJobsPage';
import PrivacyPage from '../pages/trust/PrivacyPage';
import TermsPage from '../pages/trust/TermsPage';
import TyreCalculatorPage from '../pages/tools/TyreCalculatorPage';
import LocationMicrosite from "../pages/LocationMicrosite";
import type { RouteObject } from "react-router-dom";
import { lazy } from "react";

const NotFound = lazy(() => import("@/pages/NotFound"));
const Home = lazy(() => import("@/pages/home/page"));
const ArticlesPage = lazy(() => import("@/pages/articles/page"));
const ArticlePage = lazy(() => import("@/pages/article/page"));
const LocationsPage = lazy(() => import("@/pages/locations/page"));
const ContactPage = lazy(() => import("@/pages/contact/page"));
const AreasPage = lazy(() => import("@/pages/areas/page"));
const AreaPage = lazy(() => import("@/pages/area/page"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: '/guides',
    element: <GuidesHub />,
  },
  {
    path: '/guides/:slug',
    element: <GuideArticlePage />,
  },
  {
    path: '/tools/tyre-size-calculator',
    element: <TyreCalculatorPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/recent-jobs',
    element: <RecentJobsPage />,
  },
  {
    path: '/privacy-policy',
    element: <PrivacyPage />,
  },
  {
    path: '/terms',
    element: <TermsPage />,
  },
  { path: "/:slug", element: <LocationMicrosite /> },
  {
    path: "/articles",
    element: <ArticlesPage />,
  },
  {
    path: "/articles/:slug",
    element: <ArticlePage />,
  },
  {
    path: "/locations",
    element: <LocationsPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/areas",
    element: <AreasPage />,
  },
  {
    path: "/areas/:slug",
    element: <AreaPage />,
  },
  {
    path: '/guides',
    element: <GuidesHub />,
  },
  {
    path: '/guides/:slug',
    element: <GuideArticlePage />,
  },
  {
    path: '/tools/tyre-size-calculator',
    element: <TyreCalculatorPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/recent-jobs',
    element: <RecentJobsPage />,
  },
  {
    path: '/privacy-policy',
    element: <PrivacyPage />,
  },
  {
    path: '/terms',
    element: <TermsPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;