import { Route, Routes } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import HomePage from '../pages/HomePage.jsx';
import InformationPage, { NotFoundPage } from '../pages/InformationPage.jsx';
import SearchPage from '../pages/SearchPage.jsx';
import { ServerErrorPage, SitemapPage } from '../pages/SystemPages.jsx';
import { contentPages } from '../data/content.js';

export default function App() {
  return (
    <ErrorBoundary>
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        {contentPages.map((page) => <Route key={page.path} path={page.path} element={<InformationPage />} />)}
        <Route path="/search" element={<SearchPage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/500" element={<ServerErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </ErrorBoundary>
  );
}
