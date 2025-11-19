import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import InstallPrompt from './components/PWA/InstallPrompt';
import OfflineBanner from './components/PWA/OfflineBanner';

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const Modules = lazy(() => import('./pages/Modules/Modules'));
const ModuleDetail = lazy(() => import('./pages/Modules/ModuleDetail'));
const Assessments = lazy(() => import('./pages/Assessments/Assessments'));
const AssessmentTake = lazy(() => import('./pages/Assessments/AssessmentTake'));
const Badges = lazy(() => import('./pages/Badges/Badges'));
const Simulators = lazy(() => import('./pages/Simulators/Simulators'));
const Chat = lazy(() => import('./pages/Chat/Chat'));
const Progress = lazy(() => import('./pages/Progress/Progress'));
const Settings = lazy(() => import('./pages/Settings/Settings'));
const Downloads = lazy(() => import('./pages/Downloads/Downloads'));

function App() {
  return (
    <>
      <OfflineBanner />
      <InstallPrompt />
      <Layout>
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/modules/:id" element={<ModuleDetail />} />
            <Route path="/assessments" element={<Assessments />} />
            <Route path="/assessments/:id" element={<AssessmentTake />} />
            <Route path="/badges" element={<Badges />} />
            <Route path="/simulators" element={<Simulators />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/downloads" element={<Downloads />} />
          </Routes>
        </Suspense>
      </Layout>
    </>
  );
}

export default App;
