import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Feed from './pages/Feed';
import WorldMap from './pages/WorldMap';
import Conflicts from './pages/Conflicts';
import LiveTicker from './components/LiveTicker/LiveTicker';
import { Login, Register } from './pages/Auth';
import './index.css';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar alertCount={4} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <LiveTicker />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/map" element={<WorldMap />} />
          <Route path="/conflicts" element={<Conflicts />} />
          <Route path="/alerts" element={<Feed />} />
          <Route path="/bookmarks" element={<Feed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
