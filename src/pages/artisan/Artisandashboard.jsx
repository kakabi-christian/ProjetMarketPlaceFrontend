// src/pages/artisan/ArtisanDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Eye, EyeOff, Edit, MapPin, Package, 
  Heart, TrendingUp, Phone, Mail, Loader,
  ExternalLink, Settings
} from 'lucide-react';

const ArtisanDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  
  // Données du profil (à remplacer par appel API)
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      // Mock data - à remplacer par appel API réel
      setProfile({
        id: 1,
        nom_entreprise: 'Atelier de Marie',
        nom_proprietaire: 'Marie Dupont',
        description: 'Spécialisée dans la coiffure et le maquillage professionnel depuis 10 ans. Nous offrons des services de qualité pour tous types d\'événements.',
        logo: null,
        categorie: { id: 1, nom_categorie: 'Beauté' },
        rubrique: { id: 1, nom_rubrique: 'Coiffure' },
        pays: 'Cameroun',
        ville: 'Yaoundé',
        adresse: 'Quartier Bastos, Rue 123',
        telephone: '+237 6XX XX XX XX',
        email: 'marie@atelier.cm',
        actif: true,
        latitude: null,
        longitude: null,
      });

      setStats({
        vues: 156,
        favoris: 23,
        produits: 5,
        tendance: 12,
      });

      setLoading(false);
    }, 1000);
  }, []);

  const handleToggleVisibility = async () => {
    try {
      setToggling(true);
      // TODO: Appel API pour toggle visibilité
      await new Promise(resolve => setTimeout(resolve, 500));
      setProfile({ ...profile, actif: !profile.actif });
      alert(profile.actif ? 'Profil masqué' : 'Profil visible');
    } catch (err) {
      alert('Erreur lors de la modification');
    } finally {
      setToggling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="w-8 h-8 animate-spin text-blue-900" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Aucun profil trouvé
          </h2>
          <p className="text-gray-600 mb-6">
            Vous devez d'abord créer votre profil artisan
          </p>
          <button
            onClick={() => navigate('/artisan/create')}
            className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 font-medium"
          >
            Créer mon profil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header avec bannière */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Info profil */}
            <div className="flex items-center space-x-4">
              {profile.logo ? (
                <img
                  src={profile.logo}
                  alt={profile.nom_entreprise}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-900">
                    {profile.nom_entreprise?.charAt(0) || 'A'}
                  </span>
                </div>
              )}
              <div>
                <h1 className="text-3xl font-bold">{profile.nom_entreprise}</h1>
                <p className="text-blue-200 mt-1 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {profile.ville}, {profile.pays}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Toggle visibilité */}
              <button
                onClick={handleToggleVisibility}
                disabled={toggling}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition ${
                  profile.actif
                    ? 'bg-green-500 hover:bg-green-600'
                    : 'bg-gray-500 hover:bg-gray-600'
                }`}
              >
                {profile.actif ? (
                  <>
                    <Eye className="w-5 h-5" />
                    <span>Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-5 h-5" />
                    <span>Masqué</span>
                  </>
                )}
              </button>

              {/* Modifier profil */}
              <button
                onClick={() => navigate('/artisan/edit')}
                className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-medium transition"
              >
                <Edit className="w-5 h-5" />
                <span>Modifier</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-6">
        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Vues du profil */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Vues du profil</p>
                <p className="text-3xl font-bold text-blue-900 mt-2">
                  {stats.vues}
                </p>
                <p className="text-xs text-gray-500 mt-1">Ce mois-ci</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Eye className="w-6 h-6 text-blue-900" />
              </div>
            </div>
          </div>

          {/* Favoris */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Ajouts favoris</p>
                <p className="text-3xl font-bold text-orange-500 mt-2">
                  {stats.favoris}
                </p>
                <p className="text-xs text-gray-500 mt-1">Clients intéressés</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Heart className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </div>

          {/* Produits */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Mes produits</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {stats.produits}
                </p>
                <p className="text-xs text-gray-500 mt-1">Produits actifs</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Package className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Tendance */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Tendance</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  +{stats.tendance}%
                </p>
                <p className="text-xs text-gray-500 mt-1">vs mois dernier</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informations du profil */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations générales */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Informations du profil
                </h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  profile.actif 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {profile.actif ? 'Actif' : 'Inactif'}
                </span>
              </div>

              <div className="space-y-4">
                {/* Propriétaire */}
                <div className="border-b pb-4">
                  <p className="text-sm text-gray-600">Propriétaire</p>
                  <p className="font-medium text-gray-900 mt-1">
                    {profile.nom_proprietaire}
                  </p>
                </div>

                {/* Catégorie */}
                <div className="border-b pb-4">
                  <p className="text-sm text-gray-600">Catégorie</p>
                  <div className="flex items-center mt-1 space-x-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {profile.categorie?.nom_categorie}
                    </span>
                    {profile.rubrique && (
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {profile.rubrique.nom_rubrique}
                      </span>
                    )}
                  </div>
                </div>

                {/* Localisation */}
                <div className="border-b pb-4">
                  <p className="text-sm text-gray-600">Localisation</p>
                  <p className="font-medium text-gray-900 mt-1 flex items-start">
                    <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
                    <span>
                      {profile.adresse && `${profile.adresse}, `}
                      {profile.ville}, {profile.pays}
                    </span>
                  </p>
                  {!profile.latitude && (
                    <button
                      onClick={() => navigate('/artisan/location')}
                      className="mt-2 text-sm text-orange-600 hover:text-orange-700 font-medium"
                    >
                      📍 Ajouter ma position sur la carte
                    </button>
                  )}
                </div>

                {/* Contact */}
                <div className="border-b pb-4">
                  <p className="text-sm text-gray-600 mb-2">Contact</p>
                  <div className="space-y-2">
                    <p className="flex items-center text-gray-700">
                      <Phone className="w-4 h-4 mr-2 text-gray-400" />
                      {profile.telephone}
                    </p>
                    <p className="flex items-center text-gray-700">
                      <Mail className="w-4 h-4 mr-2 text-gray-400" />
                      {profile.email}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-sm text-gray-600 mb-2">Description</p>
                  <p className="text-gray-700 leading-relaxed">
                    {profile.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions rapides */}
          <div className="space-y-6">
            {/* Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Actions rapides
              </h2>

              <div className="space-y-3">
                <button
                  onClick={() => navigate(`/artisans/${profile.id}`)}
                  className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-blue-900">Voir mon profil public</p>
                      <p className="text-sm text-blue-700">Comme vos clients le voient</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-blue-900 group-hover:translate-x-1 transition" />
                  </div>
                </button>

                <button
                  onClick={() => navigate('/artisan/products')}
                  className="w-full text-left px-4 py-3 bg-orange-50 hover:bg-orange-100 rounded-lg transition group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-orange-600">Ajouter et Gérer mes produits</p>
                      <p className="text-sm text-orange-500">{stats.produits} produit(s)</p>
                    </div>
                    <Package className="w-5 h-5 text-orange-600 group-hover:translate-x-1 transition" />
                  </div>
                </button>

                <button
                  onClick={() => navigate('/artisan/location')}
                  className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-green-700">Ma localisation</p>
                      <p className="text-sm text-green-600">
                        {profile.latitude ? 'Position définie' : 'À configurer'}
                      </p>
                    </div>
                    <MapPin className="w-5 h-5 text-green-700 group-hover:translate-x-1 transition" />
                  </div>
                </button>

                <button
                  onClick={() => navigate('/artisan/settings')}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-700">Paramètres</p>
                      <p className="text-sm text-gray-600">Gérer mon compte</p>
                    </div>
                    <Settings className="w-5 h-5 text-gray-700 group-hover:translate-x-1 transition" />
                  </div>
                </button>
              </div>
            </div>

            {/* Conseils */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg shadow p-6 border border-orange-200">
              <h3 className="font-bold text-orange-900 mb-3">💡 Conseil</h3>
              <p className="text-sm text-orange-800 leading-relaxed">
                {!profile.latitude 
                  ? "Ajoutez votre position sur la carte pour que les clients vous trouvent plus facilement !"
                  : stats.produits === 0
                  ? "Ajoutez vos premiers produits pour attirer plus de clients !"
                  : "Mettez régulièrement à jour vos produits pour rester visible !"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtisanDashboard;