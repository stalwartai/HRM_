import { Outlet } from 'react-router-dom';
import PublicHeader from './PublicHeader';
import PublicFooter from './PublicFooter';

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <PublicHeader />
      <main className="public-main">
        <Outlet />
      </main>
      <PublicFooter />
      
      <style>{`
        .public-layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .public-main {
          flex: 1;
        }
      `}</style>
    </div>
  );
}
