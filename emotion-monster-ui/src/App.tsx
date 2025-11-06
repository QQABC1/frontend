// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 导入布局组件
import AppLayout from './components/layout/AppLayout';

// 导入所有页面
import HomePage from './pages/HomePage';
import TimelinePage from './pages/TimelinePage';
import ReportPage from './pages/ReportPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* 
          设置一个父路由，它的 element 是我们的 AppLayout。
          所有需要底部导航栏的页面，都作为这个父路由的子路由。
        */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/reports" element={<ReportPage />} />
          {/* <Route path="/profile" element={<ProfilePage />} /> 未来可以添加 */}
        </Route>
        
        {/* 
          如果未来有不需要底部导航栏的页面（比如登录/注册页、详情页），
          可以把它们放在 AppLayout 路由之外。
        */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;