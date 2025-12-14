import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Globe, Heart, Share2, 
  Star, Clock, CheckCircle, MessageSquare,
  ChevronLeft, ExternalLink, Package, TrendingUp,
  Award, Users, Loader, AlertCircle
} from 'lucide-react';

const ArtisanPublicProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [products, setProducts] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    loadProfile();
  }, [id]);

  const loadProfile = async () => {
    setLoading(true);
    // Simuler chargement API
    setTimeout(() => {
      // Mock data
      setProfile({
        id: 1,
        nom_entreprise: 'Atelier de Marie',
        nom_proprietaire: 'Marie Dupont',
        description: 'Spécialisée dans la coiffure et le maquillage professionnel depuis 10 ans. Nous offrons des services de qualité pour tous types d\'événements : mariages, soirées, shooting photo. Notre équipe passionnée met son savoir-faire à votre service pour sublimer votre beauté naturelle.',
        logo: null,
        categorie: { id: 1, nom_categorie: 'Beauté' },
        rubrique: { id: 1, nom_rubrique: 'Coiffure' },
        pays: 'Cameroun',
        ville: 'Yaoundé',
        adresse: 'Quartier Bastos, Rue 123',
        telephone: '+237 6XX XX XX XX',
        email: 'marie@atelier.cm',
        site_web: 'www.atelier-marie.cm',
        actif: true,
        note_moyenne: 4.8,
        nombre_avis: 47,
        nombre_favoris: 156,
        membre_depuis: '2022-03-15',
        certifie: true,
        horaires: {
          lundi: '9h - 18h',
          mardi: '9h - 18h',
          mercredi: '9h - 18h',
          jeudi: '9h - 18h',
          vendredi: '9h - 19h',
          samedi: '10h - 16h',
          dimanche: 'Fermé'
        }
      });

      setProducts([
        {
          id: 1,
          nom: 'Coupe Femme Classique',
          description: 'Coupe et brushing pour cheveux mi-longs',
          prix: 5000,
          images: []
        },
        {
          id: 2,
          nom: 'Maquillage Mariage',
          description: 'Maquillage complet pour mariée avec essai',
          prix: 25000,
          images: []
        },
        {
          id: 3,
          nom: 'Coloration Complète',
          description: 'Coloration des racines aux pointes',
          prix: 15000,
          images: []
        }
      ]);

      setLoading(false);
    }, 1000);
  };

  const handleAddToFavorites = () => {
    setIsFavorite(!isFavorite);
    // TODO: Appel API
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.nom_entreprise,
          text: profile.description,
          url: window.location.href
        });
      } catch (err) {
        console.log('Partage annulé');
      }
    } else {
      // Copier le lien
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papiers !');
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
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profil introuvable</h2>
          <button
            onClick={() => navigate('/artisans')}
            className="text-blue-900 hover:text-blue-700 font-medium"
          >
            Retour à la recherche
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header avec bannière */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white relative">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Bouton retour */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-200 hover:text-white mb-4 transition"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Retour
          </button>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            {/* Info profil */}
            <div className="flex items-start space-x-4">
              {profile.logo ? (
                <img
                  src={profile.logo}
                  alt={profile.nom_entreprise}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center shadow-lg">
                  <span className="text-4xl font-bold text-blue-900">
                    {profile.nom_entreprise?.charAt(0) || 'A'}
                  </span>
                </div>
              )}
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-3xl font-bold">{profile.nom_entreprise}</h1>
                  {profile.certifie && (
                    <div className="bg-green-500 p-1 rounded-full" title="Profil certifié">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                  )}
                </div>
                
                <p className="text-blue-200 mb-2">{profile.nom_proprietaire}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{profile.ville}, {profile.pays}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{profile.note_moyenne}</span>
                    <span className="text-blue-200">({profile.nombre_avis} avis)</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{profile.nombre_favoris} favoris</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="bg-blue-700 px-3 py-1 rounded-full text-sm">
                    {profile.categorie.nom_categorie}
                  </span>
                  {profile.rubrique && (
                    <span className="bg-blue-700 px-3 py-1 rounded-full text-sm">
                      {profile.rubrique.nom_rubrique}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddToFavorites}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition ${
                  isFavorite
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-white text-blue-900 hover:bg-gray-100'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Favori' : 'Ajouter aux favoris'}</span>
              </button>

              <button
                onClick={() => setShowContactModal(true)}
                className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-lg font-medium transition"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Contacter</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center space-x-2 bg-white text-blue-900 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition"
              >
                <Share2 className="w-5 h-5" />
                <span>Partager</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 -mt-6">
        {/* Statistiques rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Award className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{profile.nombre_avis}</p>
            <p className="text-sm text-gray-600">Avis clients</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{profile.nombre_favoris}</p>
            <p className="text-sm text-gray-600">Favoris</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Package className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            <p className="text-sm text-gray-600">Produits</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">3+</p>
            <p className="text-sm text-gray-600">Années d'expérience</p>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="bg-white rounded-t-lg shadow-sm border-b">
          <div className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 font-medium border-b-2 transition ${
                activeTab === 'about'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              À propos
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`py-4 font-medium border-b-2 transition ${
                activeTab === 'products'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Produits & Services ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-4 font-medium border-b-2 transition ${
                activeTab === 'reviews'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Avis ({profile.nombre_avis})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            {/* Onglet À propos */}
            {activeTab === 'about' && (
              <div className="bg-white rounded-b-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">À propos de nous</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {profile.description}
                </p>

                {profile.adresse && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-blue-900" />
                      Adresse
                    </h3>
                    <p className="text-gray-700">
                      {profile.adresse}, {profile.ville}, {profile.pays}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Onglet Produits */}
            {activeTab === 'products' && (
              <div className="bg-white rounded-b-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos produits et services</h2>
                
                {products.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Aucun produit disponible pour le moment</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {products.map(product => (
                      <div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition">
                        <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={product.images[0]}
                              alt={product.nom}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Package className="w-16 h-16 text-blue-300" />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-gray-900 mb-2">{product.nom}</h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xl font-bold text-orange-500">
                              {product.prix.toLocaleString()} FCFA
                            </span>
                            <button
                              onClick={() => setShowContactModal(true)}
                              className="text-blue-900 hover:text-blue-700 font-medium text-sm"
                            >
                              Commander →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Onglet Avis */}
            {activeTab === 'reviews' && (
              <div className="bg-white rounded-b-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Avis clients</h2>
                  <div className="flex items-center space-x-2">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold">{profile.note_moyenne}</span>
                    <span className="text-gray-600">/ 5</span>
                  </div>
                </div>

                {/* Liste des avis (mockup) */}
                <div className="space-y-6">
                  <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">JD</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Jean Dupont</p>
                          <p className="text-sm text-gray-500">Il y a 2 jours</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">
                      Excellente prestation ! Marie est très professionnelle et à l'écoute. 
                      Le résultat était parfait pour mon mariage. Je recommande vivement !
                    </p>
                  </div>

                  <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">SK</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Sophie Kamga</p>
                          <p className="text-sm text-gray-500">Il y a 1 semaine</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                        <Star className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                    <p className="text-gray-700">
                      Très bon service, accueil chaleureux. Seul bémol : un peu d'attente 
                      mais le résultat en vaut la peine.
                    </p>
                  </div>
                </div>

                <button className="mt-6 text-blue-900 hover:text-blue-700 font-medium">
                  Voir tous les avis →
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4">Informations de contact</h3>
              
              <div className="space-y-3">
                {profile.telephone && (
                  <a
                    href={`tel:${profile.telephone}`}
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-900 transition"
                  >
                    <Phone className="w-5 h-5 text-blue-900" />
                    <span>{profile.telephone}</span>
                  </a>
                )}
                
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-900 transition"
                  >
                    <Mail className="w-5 h-5 text-blue-900" />
                    <span>{profile.email}</span>
                  </a>
                )}
                
                {profile.site_web && (
                  <a
                    href={`https://${profile.site_web}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-700 hover:text-blue-900 transition"
                  >
                    <Globe className="w-5 h-5 text-blue-900" />
                    <span>{profile.site_web}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Horaires */}
            {profile.horaires && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Horaires d'ouverture
                </h3>
                
                <div className="space-y-2">
                  {Object.entries(profile.horaires).map(([jour, horaire]) => (
                    <div key={jour} className="flex justify-between text-sm">
                      <span className="text-gray-600 capitalize">{jour}</span>
                      <span className="font-medium text-gray-900">{horaire}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Membre depuis */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-sm p-6 border border-blue-200">
              <div className="flex items-center space-x-3 mb-3">
                <Users className="w-6 h-6 text-blue-900" />
                <h3 className="font-bold text-blue-900">Membre vérifié</h3>
              </div>
              <p className="text-sm text-blue-800">
                Membre depuis {new Date(profile.membre_depuis).toLocaleDateString('fr-FR', { 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Contact */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Contacter {profile.nom_entreprise}</h3>
            
            <div className="space-y-4 mb-6">
              <a
                href={`tel:${profile.telephone}`}
                className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
              >
                <Phone className="w-6 h-6 text-blue-900" />
                <div>
                  <p className="font-medium text-gray-900">Appeler</p>
                  <p className="text-sm text-gray-600">{profile.telephone}</p>
                </div>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition"
              >
                <Mail className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium text-gray-900">Envoyer un email</p>
                  <p className="text-sm text-gray-600">{profile.email}</p>
                </div>
              </a>

              <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition w-full">
                <MessageSquare className="w-6 h-6 text-green-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">Message direct</p>
                  <p className="text-sm text-gray-600">Chat en ligne</p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setShowContactModal(false)}
              className="w-full px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtisanPublicProfile;