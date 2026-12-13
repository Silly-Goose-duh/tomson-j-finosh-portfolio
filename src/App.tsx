import { useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Outlet,
  Route,
  Routes,
  useLocation,
  type Location,
} from 'react-router-dom';
import { content } from './content/content';
import { getPageMeta } from './lib/pageMeta';
import { IntroLoader } from './components/IntroLoader';
import { CustomCursor } from './components/CustomCursor';
import { SiteHeader } from './components/SiteHeader';
import { useSiteMotion } from './lib/useSiteMotion';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import EventsPage from './pages/EventsPage';
import ResearchPage from './pages/ResearchPage';
import EducationPage from './pages/EducationPage';
import SkillsPage from './pages/SkillsPage';
import ContactPage from './pages/ContactPage';

function Shell() {
  useSiteMotion();
  return (
    <>
      <IntroLoader />
      <CustomCursor />
      <a className="skip-link" href="#main">{content.navigation.skipLabel}</a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
    </>
  );
}

function NotFound() {
  return (
    <section className="not-found section-wrap">
      <p className="meta-tag">404 / OFF THE MAP</p>
      <h1 className="display-heading">NOTHING HERE.</h1>
      <p>That page doesn’t exist. The work does.</p>
      <Link className="arrow-link" to="/">Back to the beginning <span aria-hidden="true">↗</span></Link>
    </section>
  );
}

function RouteTree({ location }: { location?: Location }) {
  return (
    <Routes location={location}>
      <Route element={<Shell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

type Phase = 'idle' | 'cover' | 'reveal';

function PageWipe({ phase, label = 'HOME' }: { phase: Phase; label?: string }) {
  return (
    <div className={`page-wipe page-wipe--${phase}`} aria-hidden="true">
      <span className="page-wipe__flow" />
      <span className="page-wipe__label">{label}</span>
      <span className="page-wipe__meta">TJ FINOSH ©2026</span>
    </div>
  );
}

function wipeLabelFor(pathname: string): string {
  const segment = pathname.split('/').filter(Boolean)[0];
  const labels: Record<string, string> = {
    about: 'ABOUT',
    projects: 'PROJECTS',
    events: 'EVENTS',
    research: 'RESEARCH',
    education: 'EDUCATION',
    skills: 'SKILLS',
    contact: 'CONTACT',
  };
  return labels[segment ?? ''] ?? 'HOME';
}

/** Cream liquid wipe: covers the old page, swaps routes, then reveals the new one. */
function AnimatedRoutes() {
  const location = useLocation();
  const [displayed, setDisplayed] = useState(location);
  const [phase, setPhase] = useState<Phase>('idle');
  const [wipeLabel, setWipeLabel] = useState(() => wipeLabelFor(location.pathname));
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (location.key === displayed.key) return;
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    setWipeLabel(wipeLabelFor(location.pathname));
    setPhase('cover');

    timers.current.push(
      window.setTimeout(() => {
        setDisplayed(location);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        document.title = getPageMeta(location.pathname).title;
        setPhase('reveal');
      }, 650),
    );
    timers.current.push(window.setTimeout(() => setPhase('idle'), 1500));
  }, [location, displayed.key]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  return (
    <>
      <PageWipe phase={phase} label={wipeLabel} />
      <RouteTree location={displayed} />
    </>
  );
}

/** Routed content for the SPA shell. */
export function AppRoutes() {
  return (
    <>
      <PageWipe phase="idle" />
      <RouteTree />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
