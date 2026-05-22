import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HeritagePage } from './pages/HeritagePage';
import { HomePage } from './pages/HomePage';
import { TagbeatPage } from './pages/TagbeatPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="heritage" element={<HeritagePage />} />
          <Route path="tagbeat" element={<TagbeatPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
