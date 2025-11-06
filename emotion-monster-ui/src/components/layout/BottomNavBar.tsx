// src/components/layout/BottomNavBar.tsx
import { NavLink } from 'react-router-dom';
import { FaHome, FaStream, FaChartPie, FaUserCircle } from 'react-icons/fa';
import './BottomNavBar.css';

// 定义导航项
const navItems = [
  { path: '/', icon: <FaHome />, label: '首页' },
  { path: '/timeline', icon: <FaStream />, label: '时间线' },
  { path: '/reports', icon: <FaChartPie />, label: '报告' },
  { path: '/profile', icon: <FaUserCircle />, label: '我的' }, // 为未来"个人中心"预留
];

const BottomNavBar = () => {
  return (
    <nav className="bottom-nav-bar">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          // 使用 { isActive } 来动态添加 'active' 类
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <div className="nav-icon">{item.icon}</div>
          <span className="nav-label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNavBar;