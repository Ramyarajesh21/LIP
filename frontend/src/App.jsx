import { LocaleProvider } from './locale.jsx';
import { lazy, Suspense } from 'react';
import { YouthPage } from './pages/Programmes/YouthPage.jsx';
import { HomePage } from './pages/Home/HomePage.jsx';
import { SchoolsPage } from './pages/Programmes/Schools/SchoolsPage.jsx';
import { TeachersPage } from './pages/Programmes/TeachersPage.jsx';
import { HealthcareProfessionalsPreview } from './pages/Programmes/HealthcareProfessionalsPreview.jsx';
import { ProgrammesPage } from './pages/Programmes/ProgrammesPage.jsx';
import { AboutPage } from './pages/About/AboutPage.jsx';
import { HumanDevelopmentPage } from './pages/HumanDevelopment/HumanDevelopmentPage.jsx';
import { LifelongJourney } from './pages/HumanDevelopment/LifelongJourney.jsx';
import { Individuals } from './pages/HumanDevelopment/Individuals.jsx';
import { Families } from './pages/HumanDevelopment/Families.jsx';
import { BrowserRouter, Navigate, useLocation, Route, Routes } from 'react-router-dom';
import { AboutSectionLayout } from './pages/About/AboutSectionLayout.jsx';
import { FounderMessage } from './pages/About/sections/FounderMessage.jsx';
import { Roadmap } from './pages/About/sections/Roadmap.jsx';
import { Governance } from './pages/About/sections/Governance.jsx';
import { Impact } from './pages/About/sections/Impact.jsx';
import { CorporatesPage } from './pages/Programmes/CorporatesPage.jsx';
import { CommunitiesPage } from './pages/Programmes/CommunitiesPage.jsx';
import { ClubPage } from './pages/Programmes/ClubPage.jsx';
import { EducatorPage } from './pages/Programmes/EducatorPage.jsx';
import { VolunteerNetworkPage } from './pages/Programmes/VolunteerNetworkPage.jsx';
import { PartnershipsPage } from './pages/GetInvolved/PartnershipsPage.jsx';
import { MembershipPage } from './pages/GetInvolved/MembershipPage.jsx';
import { ContactPage } from './pages/Contact/ContactPage.jsx';
import { GetInvolvedPage } from './pages/GetInvolved/GetInvolvedPage.jsx';
const RecognitionPage = lazy(() => import('./pages/GetInvolved/RecognitionPage.jsx').then((module) => ({ default: module.RecognitionPage })));

function RecognitionPageRoute() {
  return (
    <Suspense fallback={<main className="recognition-loading" role="status">Loading recognition page...</main>}>
      <RecognitionPage />
    </Suspense>
  );
}

const FutureCivilization = lazy(() => import('./pages/GlobalVision/FutureCivilization.jsx'));
const GlobalMovement = lazy(() => import('./pages/GlobalVision/GlobalMovement.jsx'));
const HumanityPeace = lazy(() => import('./pages/GlobalVision/HumanityPeace.jsx'));
const EducationalProgrammes = lazy(() => import('./pages/LearningCentre/EducationalProgrammes.jsx'));
const LearningResources = lazy(() => import('./pages/LearningCentre/LearningResources.jsx'));

function Redirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: to, search, hash }} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <LocaleProvider>
      <Routes>
        <Route path="/global-vision/future-civilization" element={<Redirect to="/future-civilization/" />} />
        {['/future-civilization/', '/ta/future-civilization/'].map(path => (
          <Route key={path} path={path} element={<Suspense fallback={null}><FutureCivilization /></Suspense>} />
        ))}
        <Route path="/global-vision/global-movement" element={<Redirect to="/global-movement/" />} />
        {['/global-movement/', '/ta/global-movement/'].map(path => (
          <Route key={path} path={path} element={<Suspense fallback={null}><GlobalMovement /></Suspense>} />
        ))}
        <Route path="/global-vision" element={<Redirect to="/global-vision/humanity-global-peace" />} />
        {['/global-vision/humanity-global-peace', '/humanity-global-peace/'].map(path => (
          <Route key={path} path={path} element={<Suspense fallback={null}><HumanityPeace /></Suspense>} />
        ))}
        <Route path="/learning-centre/educational-programmes" element={<Suspense fallback={null}><EducationalProgrammes /></Suspense>} />
        {['/learning-centre', '/learning-centre/learning-resources', '/learning-centre-knowledge-library/', '/ta/learning-centre-knowledge-library/'].map(path => (
          <Route key={path} path={path} element={<Suspense fallback={null}><LearningResources /></Suspense>} />
        ))}
        <Route path="/" element={<HomePage />} />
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
        <Route path="/ta/recognition-awards-certification" element={<RecognitionPageRoute />} />
        <Route path="/ta/recognition-awards-certification/" element={<RecognitionPageRoute />} />
        <Route path="/partnerships" element={<PartnershipsPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/get-involved/" element={<GetInvolvedPage />} />
        <Route path="/ta/get-involved" element={<GetInvolvedPage />} />
        <Route path="/ta/get-involved/" element={<GetInvolvedPage />} />
        <Route path="/get-involved/membership" element={<MembershipPage />} />
        <Route path="/join-membership" element={<MembershipPage />} />
        <Route path="/join-membership/" element={<MembershipPage />} />
        <Route path="/ta/join-membership" element={<MembershipPage />} />
        <Route path="/ta/join-membership/" element={<MembershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/ta/contact" element={<ContactPage />} />
        <Route path="/ta/contact/" element={<ContactPage />} />
        <Route path="/programmes/volunteers" element={<VolunteerNetworkPage />} />
        <Route path="/volunteer-network" element={<VolunteerNetworkPage />} />
        <Route path="/preview/healthcare-professionals" element={<HealthcareProfessionalsPreview />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/about" element={<AboutPage />} />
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
      </LocaleProvider>
    </BrowserRouter>
  );
}
