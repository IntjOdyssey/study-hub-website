import { lazy, Suspense } from "react";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";

import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";

const SubjectsPage = lazy(() => import("./pages/SubjectsPage"));
const ChapterPage = lazy(() => import("./pages/ChapterPage"));
const CourseCurriculumPage = lazy(
  () => import("./pages/CourseCurriculumPage")
);
const CurriculumChapterPage = lazy(
  () => import("./pages/CurriculumChapterPage")
);

function AdminPage() {
  return (
    <section className="main-content">
      <h1>Admin Panel</h1>
      <p>Administrator dashboard will appear here.</p>
    </section>
  );
}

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
            <Route path="/" element={<HomePage />} />

            <Route path="/subjects" element={<SubjectsPage />} />

            <Route
              path="/subjects/:subjectId/curriculum/chapters/:chapterNumber"
              element={<CurriculumChapterPage />}
            />

            <Route
              path="/subjects/:subjectId/curriculum"
              element={<CourseCurriculumPage />}
            />

            <Route
              path="/subjects/:subjectId/chapters/:chapterNumber"
              element={<ChapterPage />}
            />

            <Route
              path="/subjects/:subjectId"
              element={<SubjectsPage />}
            />

            <Route path="/admin" element={<AdminPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
