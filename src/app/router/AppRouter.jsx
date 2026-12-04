import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../../components/navigation/AppShell.jsx';
import { AchievementsPage } from '../../pages/Achievements/AchievementsPage.jsx';
import { CertificatePage } from '../../pages/Certificate/CertificatePage.jsx';
import { DashboardPage } from '../../pages/Dashboard/DashboardPage.jsx';
import { LearningPathPage } from '../../pages/LearningPath/LearningPathPage.jsx';
import { LessonPage } from '../../pages/Lesson/LessonPage.jsx';
import { PracticePage } from '../../pages/Practice/PracticePage.jsx';
import { ProblemDetailsPage } from '../../pages/ProblemSolving/ProblemDetailsPage.jsx';
import { ProblemSolvingPage } from '../../pages/ProblemSolving/ProblemSolvingPage.jsx';
import { SettingsPage } from '../../pages/Settings/SettingsPage.jsx';

export function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/learn" element={<LearningPathPage />} />
          <Route path="/learn/:topicId" element={<LessonPage />} />
          <Route path="/problems" element={<ProblemSolvingPage />} />
          <Route path="/problems/:problemId" element={<ProblemDetailsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/notes" element={<Navigate to="/practice" replace />} />
          <Route path="/certificate" element={<CertificatePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
