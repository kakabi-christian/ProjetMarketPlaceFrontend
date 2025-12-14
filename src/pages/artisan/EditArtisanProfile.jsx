// src/pages/artisan/EditArtisanProfile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Loader, Save } from 'lucide-react';

const EditArtisanProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [rubriques, setRubriques] = useState([]);

  const [formData, setFormData] = useState({
    nom_entreprise: '',
    nom_proprietaire: '',
    description: '',
    categorie: '',
    rubrique: '',
    pays: 'Cameroun',
    ville: '',
    adresse: '',
    telephone: '',
    email: '',
    logo: null,
  });

  const [errors, setErrors] = useState({});

  // Charger le profil existant
  useEffect(() => {
    const loadProfile = async () => {
      try {
        // TODO: Remplacer par appel API réel
        // const response = await artisanService.getMyProfile();
        
        // Mock data
        const mockProfile = {
          nom_entreprise: 'Atelier de Marie',
          nom_proprietaire: 'Marie Dupont',
          description: 'Spécialisée dans la coiffure et le maquillage professionnel depuis 10 ans.',
          categorie: '1',
          rubrique: '1',
          pays: 'Cameroun',
          ville: 'Yaoundé',
          adresse: 'Quartier Bastos, Rue 123',
          telephone: '+237 6XX XX XX XX',
          email: 'marie@atelier.cm',
          logo: null,
        };

        setFormData(mockProfile);
        if (mockProfile.logo) {
          setLogoPreview(mockProfile.logo);
        }
        
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert('Erreur lors du chargement du profil');
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Charger les catégories
  useEffect(() => {
    setCategories([
      { id: '1', nom: 'Beauté' },
      { id: '2', nom: 'Mode' },
      { id: '3', nom: 'Art' },
      { id: '4', nom: 'Photographie' },
      { id: '5', nom: 'Artisanat' },
    ]);
  }, []);

  // Charger les rubriques selon la catégorie
  useEffect(() => {
    if (formData.categorie) {
      const mockRubriques = {
        '1': [{ id: '1', nom: 'Coiffure' }, { id: '2', nom: 'Maquillage' }],
        '2': [{ id: '3', nom: 'Vêtements' }, { id: '4', nom: 'Accessoires' }],
        '3': [{ id: '5', nom: 'Peinture' }, { id: '6', nom: 'Sculpture' }],
        '4': [{ id: '7', nom: 'Événements' }, { id: '8', nom: 'Portraits' }],
        '5': [{ id: '9', nom: 'Bijoux' }, { id: '10', nom: 'Décoration' }],
      };
      setRubriques(mockRubriques[formData.categorie] || []);
    } else {
      setRubriques([]);
    }
  }, [formData.categorie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, logo: 'Veuillez sélectionner une image' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, logo: 'L\'image ne doit pas dépasser 5MB' }));
        return;
      }
      setFormData(prev => ({ ...prev, logo: file }));
      setLogoPreview(URL.createObjectURL(file));
      setErrors(prev => ({ ...prev, logo: '' }));
    }
  };

  const removeLogo = () => {
    setFormData(prev => ({ ...prev, logo: null }));
    setLogoPreview(null);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nom_entreprise.trim()) {
      newErrors.nom_entreprise = 'Le nom de l\'entreprise est requis';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    }
    if (!formData.categorie) {
      newErrors.categorie = 'Veuillez sélectionner une catégorie';
    }
    if (!formData.ville.trim()) {
      newErrors.ville = 'La ville est requise';
    }
    if (!formData.telephone.trim()) {
      newErrors.telephone = 'Le téléphone est requis';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSaving(true);

      // TODO: Remplacer par appel API réel
      // const data = new FormData();
      // Object.keys(formData).forEach(key => {
      //   if (formData[key] !== null && formData[key] !== '') {
      //     data.append(key, formData[key]);
      //   }
      // });
      // await artisanService.updateProfile(profileId, data);

      // Simulation
      await new Promise(resolve => setTimeout(resolve, 1500));

      alert('Profil modifié avec succès !');
      navigate('/artisan/dashboard');
    } catch (err) {
      alert('Erreur lors de la modification');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="w-8 h-8 animate-spin text-blue-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Modifier mon profil
          </h1>
          <p className="text-gray-600 mt-2">
            Mettez à jour vos informations
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Logo */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Logo de l'entreprise
            </h2>

            <div className="flex items-center space-x-6">
              {logoPreview ? (
                <div className="relative">
                  <img
                    src={logoPreview}
                    alt="Logo"
                    className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
              )}

              <div className="flex-1">
                <label className="cursor-pointer">
                  <span className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 inline-block">
                    {logoPreview ? 'Changer le logo' : 'Télécharger un logo'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-500 mt-2">
                  PNG, JPG jusqu'à 5MB
                </p>
              </div>
            </div>
            {errors.logo && <p className="text-red-600 text-sm mt-2">{errors.logo}</p>}
          </div>

          {/* Informations de base */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Informations de base
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Nom entreprise */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de l'entreprise *
                  </label>
                  <input
                    type="text"
                    name="nom_entreprise"
                    value={formData.nom_entreprise}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.nom_entreprise ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.nom_entreprise && (
                    <p className="text-red-600 text-sm mt-1">{errors.nom_entreprise}</p>
                  )}
                </div>

                {/* Nom propriétaire */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du propriétaire *
                  </label>
                  <input
                    type="text"
                    name="nom_proprietaire"
                    value={formData.nom_proprietaire}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.description && (
                  <p className="text-red-600 text-sm mt-1">{errors.description}</p>
                )}
              </div>

              {/* Catégorie et Rubrique */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie *
                  </label>
                  <select
                    name="categorie"
                    value={formData.categorie}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.categorie ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Sélectionnez</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nom}
                      </option>
                    ))}
                  </select>
                  {errors.categorie && (
                    <p className="text-red-600 text-sm mt-1">{errors.categorie}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rubrique (optionnel)
                  </label>
                  <select
                    name="rubrique"
                    value={formData.rubrique}
                    onChange={handleChange}
                    disabled={!formData.categorie}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                  >
                    <option value="">Sélectionnez</option>
                    {rubriques.map(rub => (
                      <option key={rub.id} value={rub.id}>
                        {rub.nom}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Localisation
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pays *
                  </label>
                  <input
                    type="text"
                    name="pays"
                    value={formData.pays}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ville *
                  </label>
                  <input
                    type="text"
                    name="ville"
                    value={formData.ville}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.ville ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.ville && (
                    <p className="text-red-600 text-sm mt-1">{errors.ville}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse complète (optionnel)
                </label>
                <input
                  type="text"
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Coordonnées de contact
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.telephone ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.telephone && (
                  <p className="text-red-600 text-sm mt-1">{errors.telephone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex items-center justify-between bg-white rounded-lg shadow-sm p-6">
            <button
              type="button"
              onClick={() => navigate('/artisan/dashboard')}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={saving}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center"
            >
              {saving ? (
                <>
                  <Loader className="w-5 h-5 animate-spin mr-2" />
                  <span>Enregistrement...</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  <span>Enregistrer les modifications</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditArtisanProfile;