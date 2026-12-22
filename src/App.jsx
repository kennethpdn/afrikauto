import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import TopTicker from './components/TopTicker';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ChatAssistant from './components/ChatAssistant';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <div className="min-h-screen bg-white text-afrik-black flex flex-col font-sans">
          <Toast />
          <TopTicker />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
          <ChatAssistant />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
