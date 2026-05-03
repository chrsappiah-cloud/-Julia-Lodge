import { Routes, Route } from 'react-router-dom';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import RoomsPage from '@/pages/RoomsPage';
import RoomDetailPage from '@/pages/RoomDetailPage';
import BookingPage from '@/pages/BookingPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import GuestDashboard from '@/pages/guest/GuestDashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-chrome-900 text-chrome-100 pb-16">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:id" element={<RoomDetailPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<GuestDashboard />} />
      </Routes>
      <BottomTabBar />
    </div>
  );
}
