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
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AboutSectionLayout } from './pages/About/AboutSectionLayout.jsx';
import { FounderMessage } from './pages/About/sections/FounderMessage.jsx';
import { Roadmap } from './pages/About/sections/Roadmap.jsx';
import { Governance } from './pages/About/sections/Governance.jsx';
import { Impact } from './pages/About/sections/Impact.jsx';
import { CorporatesPage } from './pages/Programmes/CorporatesPage.jsx';
import { CommunitiesPage } from './pages/Programmes/CommunitiesPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/programmes/schools" element={<SchoolsPage />} />
        <Route path="/programmes/teachers" element={<TeachersPage />} />
        <Route path="/programmes/healthcare-professionals" element={<HealthcareProfessionalsPreview />} />
        <Route path="/programmes/corporates" element={<CorporatesPage />} />
        <Route path="/programmes/communities" element={<CommunitiesPage />} />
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
    </BrowserRouter>
  );
}
