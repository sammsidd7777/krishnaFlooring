import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CarpetAssistant } from '../components/CarpetAssistant';
import { FloatingContact } from '../components/FloatingContact';
import { FloatingLocation } from '../components/FloatingLocation';
import { HeroSliderProvider } from '../components/HeroSliderContext';

export function RootLayout() {
  return (
    <HeroSliderProvider>
      <div className="app-shell editorial-site">
        <Navbar />
        <Outlet />
        <Footer />
        <CarpetAssistant />
        <FloatingContact />
        <FloatingLocation />
      </div>
    </HeroSliderProvider>
  );
}
