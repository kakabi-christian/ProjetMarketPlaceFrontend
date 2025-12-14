import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages Artisan
import ArtisanDashboard from './pages/artisan/Artisandashboard';
import CreateArtisanProfile from './pages/artisan/CreateArtisanProfile';
import EditArtisanProfile from './pages/artisan/EditArtisanProfile';
import LocationSetup from './pages/artisan/ArtisanLocationSetup';
import ManageProducts from './pages/artisan/ManageProducts';
import ArtisanSettings from './pages/artisan/ArtisanSettings';
import ArtisanPublicProfile from './pages/artisan/ArtisanPublicProfile';
// Layout
import Navbar from './components/common/Navbar';

const HomePage = () => (
  <div className="flex items-center justify-center h-screen bg-gray-50">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Bienvenue sur <span className="text-blue-900">Artisans</span><span className="text-orange-500">CM</span>
      </h1>
      <p className="text-gray-600 mb-8">Plateforme de mise en relation entre artisans et clients</p>
      <a 
        href="/artisan/create" 
        className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 inline-block font-medium"
      >
        Créer mon profil artisan
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          {/* Routes Artisan */}
          <Route path="/artisan/dashboard" element={<ArtisanDashboard />} />
          <Route path="/artisan/create" element={<CreateArtisanProfile />} />
          <Route path="/artisan/edit" element={<EditArtisanProfile />} />
          <Route path="/artisan/location" element={<LocationSetup />} />
          <Route path="/artisan/location-setup" element={<LocationSetup />} />
          <Route path="/artisan/products" element={<ManageProducts />} />
          <Route path="/artisan/settings" element={<ArtisanSettings />} />
          <Route path="/artisans/:id" element={<ArtisanPublicProfile />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;