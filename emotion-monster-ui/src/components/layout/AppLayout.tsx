// src/components/layout/AppLayout.tsx
import { Outlet } from 'react-router-dom';
import BottomNavBar from './BottomNavBar';

const AppLayout = () => {
  return (
    <div className="app-layout">
      <main className="main-content">
        {/* Outlet 将会渲染 HomePage, TimelinePage 等 */}
        <Outlet />
      </main>
      <BottomNavBar />
    </div>
  );
};

export default AppLayout;