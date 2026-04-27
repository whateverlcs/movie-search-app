import { Outlet } from 'react-router-dom';
import './RootLayout.css';

export function RootLayout() {
  return (
    <div className="layout-container">
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
