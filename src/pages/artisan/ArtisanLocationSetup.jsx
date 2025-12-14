// src/pages/artisan/ArtisanLocationSetup.jsx
import React, { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Loader, CheckCircle, Save } from 'lucide-react';

const ArtisanLocationSetup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [position, setPosition] = useState({
    latitude: 3.8480,  // Centre de Yaoundé par défaut
    longitude: 11.5021,
    address: '',
  });
  const [savedPosition, setSavedPosition] = useState(null);

  // Fonction pour obtenir la position actuelle
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('La géolocalisation n\'est pas supportée par votre navigateur');
      return;
    }

    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          address: position.address,
        });
        setGettingLocation(false);
        alert('Position obtenue avec succès !');
      },
      (error) => {
        console.error('Erreur géolocalisation:', error);
        alert('Impossible d\'obtenir votre position. Veuillez la définir manuellement.');
        setGettingLocation(false);
      }
    );
  };

  // Fonction pour rechercher une adresse
  const handleAddressSearch = () => {
    if (!position.address.trim()) {
      alert('Veuillez entrer une adresse');
      return;
    }
    // TODO: Intégrer API de géocodage (Google Maps, Nominatim, etc.)
    alert('Recherche d\'adresse à implémenter avec API de géocodage');
  };

  const handleSaveLocation = async () => {
    if (!position.latitude || !position.longitude) {
      alert('Veuillez définir votre position sur la carte');
      return;
    }

    try {
      setLoading(true);
      
      // TODO: Appel API pour sauvegarder la position
      // await artisanService.updateLocation(artisanId, position.latitude, position.longitude, position.address);
      
      // Simulation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSavedPosition(position);
      alert('Position sauvegardée avec succès !');
      
      // Redirection vers le dashboard après 1 seconde
      setTimeout(() => {
        navigate('/artisan/dashboard');
      }, 1000);
    } catch (err) {
      alert('Erreur lors de la sauvegarde');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm('Voulez-vous définir votre position plus tard ? Les clients pourront mieux vous trouver si vous définissez votre position maintenant.')) {
      navigate('/artisan/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <MapPin className="w-8 h-8 text-blue-900" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Définir ma localisation
          </h1>
          <p className="text-gray-600">
            Aidez vos clients à vous trouver facilement en définissant votre position exacte
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panneau de contrôle */}
          <div className="lg:col-span-1 space-y-6">
            {/* Recherche d'adresse */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-900" />
                Rechercher une adresse
              </h2>

              <div className="space-y-3">
                <input
                  type="text"
                  value={position.address}
                  onChange={(e) => setPosition(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Ex: Bastos, Yaoundé"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleAddressSearch}
                  className="w-full bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-800 transition"
                >
                  Rechercher
                </button>
              </div>
            </div>

            {/* Position actuelle */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Navigation className="w-5 h-5 mr-2 text-green-600" />
                Ma position actuelle
              </h2>

              <button
                onClick={getCurrentLocation}
                disabled={gettingLocation}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50 flex items-center justify-center"
              >
                {gettingLocation ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin mr-2" />
                    Obtention...
                  </>
                ) : (
                  <>
                    <Navigation className="w-5 h-5 mr-2" />
                    Utiliser ma position
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 mt-2">
                Autorisez l'accès à votre localisation dans votre navigateur
              </p>
            </div>

            {/* Coordonnées actuelles */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Coordonnées
              </h2>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Latitude</label>
                  <input
                    type="number"
                    step="0.000001"
                    value={position.latitude}
                    onChange={(e) => setPosition(prev => ({ ...prev, latitude: parseFloat(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Longitude</label>
                  <input
                    type="number"
                    step="0.000001"
                    value={position.longitude}
                    onChange={(e) => setPosition(prev => ({ ...prev, longitude: parseFloat(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Statut */}
            {savedPosition && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900 text-sm">Position sauvegardée !</p>
                  <p className="text-xs text-green-700 mt-1">
                    Lat: {savedPosition.latitude.toFixed(6)}<br />
                    Lon: {savedPosition.longitude.toFixed(6)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Carte */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Carte interactive
              </h2>

              {/* Zone de carte (à remplacer par Leaflet ou Google Maps) */}
              <div className="relative bg-gray-100 rounded-lg h-[500px] flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium mb-2">
                    Carte interactive à intégrer
                  </p>
                  <p className="text-sm text-gray-500 max-w-md">
                    Intégrez Leaflet ou Google Maps ici pour permettre à l'artisan 
                    de cliquer sur la carte et définir sa position exacte
                  </p>
                  <div className="mt-4 p-4 bg-white rounded-lg inline-block">
                    <p className="text-xs text-gray-600 mb-2">Position actuelle :</p>
                    <p className="font-mono text-sm text-blue-900">
                      {position.latitude.toFixed(6)}, {position.longitude.toFixed(6)}
                    </p>
                  </div>
                </div>

                {/* Marqueur fictif au centre */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <MapPin className="w-12 h-12 text-red-500 drop-shadow-lg animate-bounce" fill="currentColor" />
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md text-xs font-medium whitespace-nowrap">
                      Ma position
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>💡 Comment ça marche :</strong><br />
                  1. Recherchez votre adresse ou utilisez votre position actuelle<br />
                  2. Ajustez le marqueur sur la carte si nécessaire<br />
                  3. Sauvegardez votre position
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="mt-8 flex items-center justify-between bg-white rounded-lg shadow p-6">
          <button
            onClick={handleSkip}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 font-medium"
          >
            Passer cette étape
          </button>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/artisan/dashboard')}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              onClick={handleSaveLocation}
              disabled={loading}
              className="bg-orange-500 text-white px-8 py-2 rounded-lg hover:bg-orange-600 disabled:opacity-50 flex items-center font-medium"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin mr-2" />
                  Sauvegarde...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Sauvegarder ma position
                </>
              )}
            </button>
          </div>
        </div>

        {/* Note technique */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>📌 Note technique :</strong> Pour avoir une vraie carte interactive, vous devez intégrer :
          </p>
          <ul className="text-sm text-yellow-700 mt-2 ml-4 list-disc space-y-1">
            <li><strong>Leaflet</strong> (gratuit, recommandé) : <code className="bg-yellow-100 px-1 rounded">npm install leaflet react-leaflet</code></li>
            <li><strong>Google Maps</strong> : <code className="bg-yellow-100 px-1 rounded">npm install @react-google-maps/api</code></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ArtisanLocationSetup;