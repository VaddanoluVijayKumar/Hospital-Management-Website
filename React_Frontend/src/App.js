import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import all components and pages
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Hospitals from './pages/Hospitals';
import Quotes from './pages/Quotes';
import Payments from './pages/Payments';
import AdminDashboard from './pages/AdminDashboard';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;