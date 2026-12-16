
import { lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageTransition from "../components/animations/PageTransition";

// Admin Pages
const AdminLogin = lazy(() => import("../admin/AdminLogin"));
const AdminGuard = lazy(() => import("../admin/AdminGuard"));
const AdminDashboard = lazy(() => import("../admin/AdminDashboard"));
const AdminMessages = lazy(() => import("../admin/AdminMessages"));
const AdminProjects = lazy(() => import("../admin/AdminProjects"));
const AdminProfile = lazy(() => import("../admin/AdminProfile"));
const AdminAnalytics = lazy(() => import("../admin/AdminAnalytics"));

// Public Pages
const pages = {
  Home: lazy(() => import("../pages/Home")),
  Universe: lazy(() => import("../pages/Universe")),
  About: lazy(() => import("../pages/About")),
  Skills: lazy(() => import("../pages/Skills")),
  Projects: lazy(() => import("../pages/Projects")),
  ProjectDetail: lazy(() => import("../pages/ProjectDetail")),
  Journey: lazy(() => import("../pages/Journey")),
  Achievements: lazy(() => import("../pages/Achievements")),
  Assistant: lazy(() => import("../pages/Assistant")),
  Contact: lazy(() => import("../pages/Contact")),
  Terminal: lazy(() => import("../pages/Terminal")),
  NotFound: lazy(() => import("../pages/NotFound")),
};

const R = ({ p: P }) => (
  <PageTransition>
    <P />
  </PageTransition>
);

export default function AppRoutes() {
  const loc = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={loc} key={loc.pathname}>

        {/* Public Website */}
        <Route path="/" element={<R p={pages.Home} />} />
        <Route path="/universe" element={<R p={pages.Universe} />} />
        <Route path="/about" element={<R p={pages.About} />} />
        <Route path="/skills" element={<R p={pages.Skills} />} />
        <Route path="/projects" element={<R p={pages.Projects} />} />
        <Route path="/projects/:slug" element={<R p={pages.ProjectDetail} />} />
        <Route path="/journey" element={<R p={pages.Journey} />} />
        <Route path="/achievements" element={<R p={pages.Achievements} />} />
        <Route path="/assistant" element={<R p={pages.Assistant} />} />
        <Route path="/contact" element={<R p={pages.Contact} />} />
        <Route path="/terminal" element={<R p={pages.Terminal} />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Pages */}
        <Route path="/admin" element={<AdminGuard />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="analytics" element={<AdminAnalytics />} />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<R p={pages.NotFound} />} />

      </Routes>
    </AnimatePresence>
  );
}
