// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* 未来可以添加其他页面，例如 /profile, /diary 等 */}
      </Routes>
    </Router>
  );
}

export default App;