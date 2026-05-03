import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BottomTabBar } from './BottomTabBar';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-chrome-900 text-chrome-100">
      <Navbar />
      <main className="pt-14 pb-16">{children}</main>
      <Footer />
      <BottomTabBar />
    </div>
  );
}
