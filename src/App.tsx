
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";

const SubjectsPage = lazy(() => import("./pages/SubjectsPage"));

const CourseCurriculumPage = lazy(
  () => import("./pages/CourseCurriculumPage")
);

const CurriculumChapterPage = lazy(
  () => import("./pages/CurriculumChapterPage")
);

const LibraryPage = lazy(() => import("./pages/LibraryPage"));

const EconomicsUpdatesPage = lazy(() => import("./pages/EconomicsUpdatesPage"));

const StudyToolsPage = lazy(() => import("./pages/StudyToolsPage"));

const EconometricsLabPage = lazy(() => import("./pages/EconometricsLabPage"));

const AboutPage = lazy(() => import("./pages/AboutPage"));

function NotFoundPage() {
  return (
    <section className="main-content">
      <h1>404 - Page Not Found</h1>
    </section>
  );
}

function PageLoader() {
  return (
    <div
      className="page-loading"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="page-loading-spinner" />
      <p>Loading your study page...</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-layout">
      <SiteHeader />

      <main className="main-content" id="main-content" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<HomePage />} />

            <Route path="/subjects" element={<SubjectsPage />} />

            <Route path="/library" element={<LibraryPage />} />

            <Route path="/practice" element={<EconomicsUpdatesPage />} />

            <Route path="/study-tools" element={<StudyToolsPage />} />

            <Route path="/econometrics-lab" element={<EconometricsLabPage />} />

            <Route path="/about" element={<AboutPage />} />

            {/* Subject and curriculum routes */}
            <Route
              path="/subjects/:subjectId"
              element={<SubjectsPage />}
            />

            <Route
              path="/subjects/:subjectId/curriculum"
              element={<CourseCurriculumPage />}
            />

            <Route
              path="/subjects/:subjectId/curriculum/chapters/:chapterNumber"
              element={<CurriculumChapterPage />}
            />

            <Route
              path="/subjects/:subjectId/chapters/:chapterNumber"
              element={<CurriculumChapterPage />}
            />

            <Route
              path="/subjects/:subjectId/curriculum/chapters/:chapterNumber/topics/:topicSlug"
              element={<CurriculumChapterPage />}
            />

            <Route
              path="/subjects/:subjectId/chapters/:chapterNumber/topics/:topicSlug"
              element={<CurriculumChapterPage />}
            />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
