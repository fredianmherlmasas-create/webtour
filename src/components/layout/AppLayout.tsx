import { Outlet } from 'react-router-dom';
import { SiteNav } from './SiteNav';
import { BackgroundMusicPlayer } from './BackgroundMusicPlayer';

export function AppLayout() {
  return (
    <>
      <SiteNav />
      <BackgroundMusicPlayer />
      <Outlet />
      <footer className="border-t border-brand-muted/30 bg-brand-dark py-12 text-center text-white/70">
        <div className="section-container font-ui text-sm">
          © {new Date().getFullYear()} Tagbilaran City Tourism · City of Peace and Friendship
        </div>
      </footer>
    </>
  );
}
