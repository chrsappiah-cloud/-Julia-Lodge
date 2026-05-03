import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/5">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 h-14">
        <Link to="/" className="text-lg font-bold text-emerald-400">Julia Lodge</Link>
      </div>
    </nav>
  );
}
