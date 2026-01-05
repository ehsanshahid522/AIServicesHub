import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SentimentPage from './pages/SentimentPage';
import QAPage from './pages/QAPage';
import TextGenPage from './pages/TextGenPage';
import TranslatePage from './pages/TranslatePage';
import GenderPage from './pages/GenderPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gender" element={<GenderPage />} />
          <Route path="/textgen" element={<TextGenPage />} />
          <Route path="/translate" element={<TranslatePage />} />
          <Route path="/sentiment" element={<SentimentPage />} />
          <Route path="/qa" element={<QAPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
