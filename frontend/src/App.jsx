import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import GoLive from './pages/GoLive';
import WatchLive from './pages/WatchLive';

export default function App() {
  const [user, setUser] = useState('Rahul');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<Dashboard user={user} setUser={setUser} />} />
        <Route path="/go-live" element={<GoLive user={user} />} />
        <Route path="/watch/:streamId/:peerId" element={<WatchLive />} />
      </Routes>
    </BrowserRouter>
  );
}