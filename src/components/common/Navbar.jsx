// src/components/common/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Menu, X, LogOut, LayoutDashboard, Package, 
  MapPin, Settings, Bell, MessageSquare, Heart,
  Search, User, Briefcase, TrendingUp,
  Info
} from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const isAuthenticated = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName') || 'Utilisateur';
  const entrepriseName = localStorage.getItem('entrepriseName') || userName;

  // Simuler des notifications (à remplacer par appel API)
  const notifications = [
    { id: 1, type: 'favoris', message: 'Jean a ajouté votre profil en favori', time: '5 min' },
    { id: 2, type: 'vue', message: '12 nouvelles vues sur votre profil', time: '1h' },
    { id: 3, type: 'message', message: 'Nouveau message de Marie', time: '2h' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('entrepriseName');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-white">Artisans</span>
              <span className="text-xl font-bold text-orange-400">CM</span>
              <p className="text-xs text-blue-200">
                {isAuthenticated && userRole === 'artisan' 
                  ? entrepriseName 
                  : isAuthenticated && userRole === 'client'
                  ? userName
                  : 'Bienvenue....'}
              </p>
            </div>
          </Link>

          {/* Menu Desktop - Non connecté */}
          {!isAuthenticated && (
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/artisans"
                className="text-blue-100 hover:text-white font-medium transition flex items-center space-x-1"
              >
                <Search className="w-4 h-4" />
                <span>Comment ça marche</span>
              </Link>
              <Link
                to="/explication"
                className="text-blue-100 hover:text-white font-medium transition flex items-center space-x-1"
              >
                <Info className="w-4 h-4" />
                <span>A propos</span>
              </Link>
              <Link
                to="/about"
                className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition font-medium shadow-md hover:shadow-lg"
              >
                Déconnexion
              </Link>
            </div>
          )}

          {/* Menu Desktop - Artisan connecté */}
          {isAuthenticated && userRole === 'artisan' && (
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/artisan/dashboard"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/artisan/dashboard')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>

              <Link
                to="/artisan/products"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/artisan/products')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Mes Produits</span>
              </Link>

              <Link
                to="/artisan/messages"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/artisan/messages')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Messages</span>
                <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
              </Link>

              <Link
                to="/artisan/stats"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/artisan/stats')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Statistiques</span>
              </Link>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-blue-100 hover:text-white hover:bg-blue-800 rounded-lg transition"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-4 py-3">
                      <h3 className="text-white font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notif => (
                        <div
                          key={notif.id}
                          className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer"
                        >
                          <p className="text-sm text-gray-900">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-3 bg-gray-50 text-center">
                      <Link
                        to="/artisan/notifications"
                        className="text-sm text-blue-900 hover:text-blue-700 font-medium"
                        onClick={() => setShowNotifications(false)}
                      >
                        Voir toutes les notifications
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu Profil */}
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-blue-800 transition">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {entrepriseName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-white font-medium hidden lg:block">{entrepriseName}</span>
                </button>

                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="py-2">
                    <Link
                      to="/artisan/edit"
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Modifier mon profil</span>
                    </Link>
                    <Link
                      to="/artisan/location"
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Ma Localisation</span>
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-red-50 text-red-600 w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Menu Desktop - Client connecté */}
          {isAuthenticated && userRole === 'client' && (
            <div className="hidden md:flex items-center space-x-4">
              <Link
                to="/artisans"
                className="flex items-center space-x-2 text-blue-100 hover:text-white font-medium transition"
              >
                <Search className="w-4 h-4" />
                <span>Trouver un artisan</span>
              </Link>

              <Link
                to="/client/favoris"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/client/favoris')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <Heart className="w-4 h-4" />
                <span>Mes Favoris</span>
              </Link>

              <Link
                to="/client/messages"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition ${
                  isActive('/client/messages')
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Messages</span>
              </Link>

              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-blue-800 transition">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {userName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-white font-medium hidden lg:block">{userName}</span>
                </button>

                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="py-2">
                    <Link
                      to="/client/profile"
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      <User className="w-4 h-4" />
                      <span>Mon Profil</span>
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-red-50 text-red-600 w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Déconnexion</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bouton Menu Mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-orange-400 transition"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-blue-700 py-4">
            <div className="flex flex-col space-y-2">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/artisans"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Search className="w-4 h-4" />
                    <span>Trouver un artisan</span>
                  </Link>
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <User className="w-4 h-4" />
                    <span>Connexion</span>
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 text-center font-medium"
                  >
                    Créer mon profil
                  </Link>
                </>
              ) : userRole === 'artisan' ? (
                <>
                  <div className="px-3 py-2 border-b border-blue-700 mb-2">
                    <p className="text-blue-200 text-xs">Connecté en tant que</p>
                    <p className="text-white font-semibold">{entrepriseName}</p>
                  </div>
                  <Link
                    to="/artisan/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/artisan/products"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Package className="w-4 h-4" />
                    <span>Mes Produits</span>
                  </Link>
                  <Link
                    to="/artisan/messages"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Messages</span>
                    <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
                  </Link>
                  <Link
                    to="/artisan/stats"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>Statistiques</span>
                  </Link>
                  <Link
                    to="/artisan/notifications"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Bell className="w-4 h-4" />
                    <span>Notifications</span>
                  </Link>
                  <hr className="border-blue-700 my-2" />
                  <Link
                    to="/artisan/edit"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Modifier mon profil</span>
                  </Link>
                  <Link
                    to="/artisan/location"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Ma Localisation</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 text-red-300 hover:text-red-100 hover:bg-red-900 px-3 py-2 rounded-lg transition w-full text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="px-3 py-2 border-b border-blue-700 mb-2">
                    <p className="text-blue-200 text-xs">Connecté en tant que</p>
                    <p className="text-white font-semibold">{userName}</p>
                  </div>
                  <Link
                    to="/artisans"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Search className="w-4 h-4" />
                    <span>Trouver un artisan</span>
                  </Link>
                  <Link
                    to="/client/favoris"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <Heart className="w-4 h-4" />
                    <span>Mes Favoris</span>
                  </Link>
                  <Link
                    to="/client/messages"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Messages</span>
                  </Link>
                  <hr className="border-blue-700 my-2" />
                  <Link
                    to="/client/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-blue-100 hover:text-white hover:bg-blue-800 px-3 py-2 rounded-lg transition"
                  >
                    <User className="w-4 h-4" />
                    <span>Mon Profil</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 text-red-300 hover:text-red-100 hover:bg-red-900 px-3 py-2 rounded-lg transition w-full text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Déconnexion</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;