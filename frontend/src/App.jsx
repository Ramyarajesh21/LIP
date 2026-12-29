import { LocaleProvider } from './locale.jsx';
import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { HomePage } from './pages/Home/HomePage.jsx';
import { BrowserRouter, Navigate, Outlet, useLocation, useNavigationType, Route, Routes } from 'react-router-dom';
import { SiteHeader } from './components/layout/SiteHeader.jsx';
import { SiteFooter } from './components/layout/SiteFooter.jsx';
import homeStyles from './pages/Home/HomePage.module.css';
import aboutStyles from './pages/About/AboutPage.module.css';

const YouthPage = lazy(() => import('./pages/Programmes/YouthPage.jsx').then(m => ({ default: m.YouthPage })));
const SchoolsPage = lazy(() => import('./pages/Programmes/Schools/SchoolsPage.jsx').then(m => ({ default: m.SchoolsPage })));
const TeachersPage = lazy(() => import('./pages/Programmes/TeachersPage.jsx').then(m => ({ default: m.TeachersPage })));
const HealthcareProfessionalsPreview = lazy(() => import('./pages/Programmes/HealthcareProfessionalsPreview.jsx').then(m => ({ default: m.HealthcareProfessionalsPreview })));
const ProgrammesPage = lazy(() => import('./pages/Programmes/ProgrammesPage.jsx').then(m => ({ default: m.ProgrammesPage })));
const AboutPage = lazy(() => import('./pages/About/AboutPage.jsx').then(m => ({ default: m.AboutPage })));
const HumanDevelopmentPage = lazy(() => import('./pages/HumanDevelopment/HumanDevelopmentPage.jsx').then(m => ({ default: m.HumanDevelopmentPage })));
const LifelongJourney = lazy(() => import('./pages/HumanDevelopment/LifelongJourney.jsx').then(m => ({ default: m.LifelongJourney })));
const Individuals = lazy(() => import('./pages/HumanDevelopment/Individuals.jsx').then(m => ({ default: m.Individuals })));
const Families = lazy(() => import('./pages/HumanDevelopment/Families.jsx').then(m => ({ default: m.Families })));
const AboutSectionLayout = lazy(() => import('./pages/About/AboutSectionLayout.jsx').then(m => ({ default: m.AboutSectionLayout })));
const FounderMessage = lazy(() => import('./pages/About/sections/FounderMessage.jsx').then(m => ({ default: m.FounderMessage })));
const Roadmap = lazy(() => import('./pages/About/sections/Roadmap.jsx').then(m => ({ default: m.Roadmap })));
const Governance = lazy(() => import('./pages/About/sections/Governance.jsx').then(m => ({ default: m.Governance })));
const Impact = lazy(() => import('./pages/About/sections/Impact.jsx').then(m => ({ default: m.Impact })));
const CorporatesPage = lazy(() => import('./pages/Programmes/CorporatesPage.jsx').then(m => ({ default: m.CorporatesPage })));
const CommunitiesPage = lazy(() => import('./pages/Programmes/CommunitiesPage.jsx').then(m => ({ default: m.CommunitiesPage })));
const ClubPage = lazy(() => import('./pages/Programmes/ClubPage.jsx').then(m => ({ default: m.ClubPage })));
const EducatorPage = lazy(() => import('./pages/Programmes/EducatorPage.jsx').then(m => ({ default: m.EducatorPage })));
const VolunteerNetworkPage = lazy(() => import('./pages/Programmes/VolunteerNetworkPage.jsx').then(m => ({ default: m.VolunteerNetworkPage })));
const PartnershipsPage = lazy(() => import('./pages/GetInvolved/PartnershipsPage.jsx').then(m => ({ default: m.PartnershipsPage })));
const MembershipPage = lazy(() => import('./pages/GetInvolved/MembershipPage.jsx').then(m => ({ default: m.MembershipPage })));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage.jsx').then(m => ({ default: m.ContactPage })));
const GetInvolvedPage = lazy(() => import('./pages/GetInvolved/GetInvolvedPage.jsx').then(m => ({ default: m.GetInvolvedPage })));
const FutureCivilization = lazy(() => import('./pages/GlobalVision/FutureCivilization.jsx'));
const GlobalMovement = lazy(() => import('./pages/GlobalVision/GlobalMovement.jsx'));
const HumanityPeace = lazy(() => import('./pages/GlobalVision/HumanityPeace.jsx'));
const EducationalProgrammes = lazy(() => import('./pages/LearningCentre/EducationalProgrammes.jsx'));
const LearningResources = lazy(() => import('./pages/LearningCentre/LearningResources.jsx'));
const RecognitionPage = lazy(() => import('./pages/GetInvolved/RecognitionPage.jsx').then((module) => ({ default: module.RecognitionPage })));

function RecognitionPageRoute() {
  return (
    <Suspense fallback={<main className="recognition-loading" role="status">Loading recognition page...</main>}>
      <RecognitionPage />
    </Suspense>
  );
}

const canonicalPaths = {
  '/global-vision': '/global-vision/humanity-global-peace',
  '/global-vision/global-movement': '/global-movement/',
  '/global-vision/future-civilization': '/future-civilization/',
};

function useNavigationScroll() {
  const { key, pathname, hash } = useLocation();
  const action = useNavigationType();
  const positions = useRef(new Map());
  const previousPath = useRef(null);

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = original; };
  }, []);

  useLayoutEffect(() => {
    const saved = positions.current.get(key);
    if (action === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (!hash && action !== 'POP' && previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    previousPath.current = pathname;
    const remember = () => positions.current.set(key, window.scrollY);
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [action, key, pathname, hash]);
}

function NavigationFragment() {
  useNavigationScroll();
  const { key, pathname, hash } = useLocation();
  const action = useNavigationType();
  const previousLocation = useRef(null);

  useLayoutEffect(() => {
    const previous = previousLocation.current;
    previousLocation.current = { pathname, hash };

    // About and Future Civilization manage their own section navigation.
    const pageHandlesHash = /^\/about\/?$/i.test(pathname) || pathname.replace(/\/$/, '').endsWith('/future-civilization') ||
      (pathname === '/human-development' && hash === '#framework');
    if (!hash || pageHandlesHash || (previous && action === 'POP' && pathname !== '/')) return;
    if (previous?.pathname === pathname && previous.hash === hash) return;
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Keep malformed fragments safe to open.
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [key, pathname, hash, action]);

  return null;
}

function NavigationLayout() {
  const { pathname, search, hash } = useLocation();
  const path = pathname.replace(/\/$/, '').toLowerCase();
  const home = path === '';
  const about = path === '/about';
  const canonical = canonicalPaths[path];

  return <div className={home ? homeStyles.page : about ? aboutStyles.page : undefined}
              id={about ? 'about-top' : undefined}>
    {(home || about) && <a className="skip-link" href={home ? '#main-content' : '#about-main'}>
      {home && false ? '??????? ?????????????????? ?????????' : 'Skip to main content'}
    </a>}
    <SiteHeader />
    <Outlet />
    <SiteFooter />
    {canonical && <Navigate replace to={{ pathname: canonical, search, hash }} />}
  </div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <LocaleProvider>
      <Suspense fallback={null}>
      <Routes>
        <Route element={<NavigationLayout />}>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/" element={<HomePage />} />
          {['/global-vision/future-civilization', '/future-civilization/'].map(path => (
            <Route key={path} path={path} element={<FutureCivilization />} />
          ))}
          {['/global-vision/global-movement', '/global-movement/'].map(path => (
            <Route key={path} path={path} element={<GlobalMovement />} />
          ))}
          {['/global-vision', '/global-vision/humanity-global-peace', '/humanity-global-peace/'].map(path => (
            <Route key={path} path={path} element={<HumanityPeace />} />
          ))}
          <Route path="/learning-centre/educational-programmes" element={<EducationalProgrammes />} />
          {['/learning-centre', '/learning-centre/learning-resources', '/learning-centre-knowledge-library/'].map(path => (
            <Route key={path} path={path} element={<LearningResources />} />
          ))}
        </Route>
        <Route path="/programmes/schools" element={<SchoolsPage />} />
        <Route path="/programmes/teachers" element={<TeachersPage />} />
        <Route path="/programmes/healthcare-professionals" element={<HealthcareProfessionalsPreview />} />
        <Route path="/programmes/corporates" element={<CorporatesPage />} />
        <Route path="/programmes/youth" element={<YouthPage />} />
        <Route path="/programmes/communities" element={<CommunitiesPage />} />
        <Route path="/programmes/clubs" element={<ClubPage />} />
        <Route path="/live-in-peace-club" element={<ClubPage />} />
        <Route path="/programmes/educators" element={<EducatorPage />} />
        <Route path="/live-in-peace-educator" element={<EducatorPage />} />
        <Route path="/get-involved/partnerships" element={<PartnershipsPage />} />
        <Route path="/recognition-awards-certification" element={<RecognitionPageRoute />} />
        <Route path="/recognition-awards-certification/" element={<RecognitionPageRoute />} />
        <Route path="/get-involved/recognition" element={<RecognitionPageRoute />} />
        <Route path="/get-involved/recognition/" element={<RecognitionPageRoute />} />
        <Route path="/partnerships" element={<PartnershipsPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/get-involved/" element={<GetInvolvedPage />} />
        <Route path="/get-involved/membership" element={<MembershipPage />} />
        <Route path="/join-membership" element={<MembershipPage />} />
        <Route path="/join-membership/" element={<MembershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/programmes/volunteers" element={<VolunteerNetworkPage />} />
        <Route path="/volunteer-network" element={<VolunteerNetworkPage />} />
        <Route path="/preview/healthcare-professionals" element={<HealthcareProfessionalsPreview />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route element={<AboutSectionLayout />}>
          <Route path="/about/founders-message" element={<FounderMessage />} />
          <Route path="/about/roadmap" element={<Roadmap />} />
          <Route path="/about/transparency-governance" element={<Governance />} />
          <Route path="/about/impact" element={<Impact />} />
          <Route path="/human-development/lifelong-journey" element={<LifelongJourney />} />
          <Route path="/human-development/individuals" element={<Individuals />} />
          <Route path="/human-development/families" element={<Families />} />
        </Route>
        <Route path="/human-development" element={<HumanDevelopmentPage />} />
      </Routes>
      <NavigationFragment />
      </Suspense>
      </LocaleProvider>
    </BrowserRouter>
  );
}
