import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import CorpusPage from '@/pages/CorpusPage';
import PreprocessPage from '@/pages/PreprocessPage';
import TrainingPage from '@/pages/TrainingPage';
import EvaluationPage from '@/pages/EvaluationPage';
import PlaygroundPage from '@/pages/PlaygroundPage';
import VersionsPage from '@/pages/VersionsPage';
import ExportPage from '@/pages/ExportPage';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/corpus" replace />} />
          <Route path="/corpus" element={<CorpusPage />} />
          <Route path="/preprocess" element={<PreprocessPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/evaluation" element={<EvaluationPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
          <Route path="/versions" element={<VersionsPage />} />
          <Route path="/export" element={<ExportPage />} />
          <Route path="*" element={<Navigate to="/corpus" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
