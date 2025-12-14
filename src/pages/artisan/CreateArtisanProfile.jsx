// src/pages/artisan/CreateArtisanProfile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Loader, Check } from 'lucide-react';

const CreateArtisanProfile = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [rubriques, setRubriques] = useState([]);
  const [logoPreview, setLogoPreview] = useState(null);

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

  // Simuler le chargement des catégories (à remplacer par API)
  useEffect(() => {
    // Mock data - à remplacer par appel API
    setCategories([
      { id: 1, nom: 'Beauté' },
      { id: 2, nom: 'Mode' },
      { id: 3, nom: 'Art' },
      { id: 4, nom: 'Photographie' },
      { id: 5, nom: 'Artisanat' },
    ]);
  }, []);

  // Charger les rubriques selon la catégorie
  useEffect(() => {
    if (formData.categorie) {
      // Mock data - à remplacer par appel API
      const mockRubriques = {
        1: [{ id: 1, nom: 'Coiffure' }, { id: 2, nom: 'Maquillage' }, { id: 3, nom: 'Soins' }],
        2: [{ id: 4, nom: 'Vêtements' }, { id: 5, nom: 'Accessoires' }],
        3: [{ id: 6, nom: 'Peinture' }, { id: 7, nom: 'Sculpture' }],
        4: [{ id: 8, nom: 'Événements' }, { id: 9, nom: 'Portraits' }],
        5: [{ id: 10, nom: 'Bijoux' }, { id: 11, nom: 'Décoration' }],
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

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.nom_entreprise.trim()) {
        newErrors.nom_entreprise = 'Le nom de l\'entreprise est requis';
      }
      if (!formData.nom_proprietaire.trim()) {
        newErrors.nom_proprietaire = 'Le nom du propriétaire est requis';
      }
      if (!formData.description.trim()) {
        newErrors.description = 'La description est requise';
      } else if (formData.description.length < 50) {
        newErrors.description = 'La description doit contenir au moins 50 caractères';
      }
    }

    if (step === 2) {
      if (!formData.categorie) {
        newErrors.categorie = 'Veuillez sélectionner une catégorie';
      }
      if (!formData.ville.trim()) {
        newErrors.ville = 'La ville est requise';
      }
    }

    if (step === 3) {
      if (!formData.telephone.trim()) {
        newErrors.telephone = 'Le numéro de téléphone est requis';
      }
      if (!formData.email.trim()) {
        newErrors.email = 'L\'email est requis';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email invalide';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(3)) return;

    try {
      setLoading(true);
      
      // TODO: Remplacer par appel API réel
      // const data = new FormData();
      // Object.keys(formData).forEach(key => {
      //   if (formData[key] !== null && formData[key] !== '') {
      //     data.append(key, formData[key]);
      //   }
      // });
      // await artisanService.createProfile(data);

      // Simulation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('Profil créé avec succès ! Vous allez être redirigé vers la page de géolocalisation.');
      navigate('/artisan/location-setup');
    } catch (err) {
      alert('Erreur lors de la création du profil');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Informations', completed: currentStep > 1 },
    { number: 2, title: 'Catégorie & Localisation', completed: currentStep > 2 },
    { number: 3, title: 'Contact', completed: currentStep > 3 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Créer mon profil artisan
          </h1>
          <p className="text-gray-600">
            Renseignez vos informations pour être visible sur la plateforme
          </p>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                      step.completed
                        ? 'bg-green-500 text-white'
                        : currentStep === step.number
                        ? 'bg-blue-900 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {step.completed ? <Check className="w-6 h-6" /> : step.number}
                  </div>
                  <span className="text-sm mt-2 font-medium">{step.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 w-24 mx-4 ${
                      step.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Formulaire */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <form onSubmit={handleSubmit}>
            {/* ÉTAPE 1 : Informations de base */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informations de base
                </h2>

                {/* Logo */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo de l'entreprise
                  </label>
                  <div className="flex items-center space-x-6">
                    {logoPreview ? (
                      <div className="relative">
                        <img
                          src={logoPreview}
                          alt="Logo"
                          className="w-24 h-24 object-cover rounded-lg border-2 border-gray-300"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setLogoPreview(null);
                            setFormData(prev => ({ ...prev, logo: null }));
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                        <Upload className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                    <label className="cursor-pointer">
                      <span className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 inline-block">
                        {logoPreview ? 'Changer' : 'Télécharger'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {errors.logo && <p className="text-red-600 text-sm mt-1">{errors.logo}</p>}
                </div>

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
                    placeholder="Ex: Atelier de Marie"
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
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.nom_proprietaire ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Votre nom complet"
                  />
                  {errors.nom_proprietaire && (
                    <p className="text-red-600 text-sm mt-1">{errors.nom_proprietaire}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description de votre activité *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.description ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Décrivez votre activité, vos services, votre savoir-faire..."
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.description.length} / 50 caractères minimum
                  </p>
                  {errors.description && (
                    <p className="text-red-600 text-sm mt-1">{errors.description}</p>
                  )}
                </div>
              </div>
            )}

            {/* ÉTAPE 2 : Catégorie et Localisation */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Catégorie et Localisation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Catégorie */}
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

                  {/* Rubrique */}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Pays */}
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

                  {/* Ville */}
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
                      placeholder="Ex: Yaoundé"
                    />
                    {errors.ville && (
                      <p className="text-red-600 text-sm mt-1">{errors.ville}</p>
                    )}
                  </div>
                </div>

                {/* Adresse */}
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
                    placeholder="Ex: Quartier Bastos, Rue 123"
                  />
                </div>
              </div>
            )}

            {/* ÉTAPE 3 : Contact */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Coordonnées de contact
                </h2>

                {/* Téléphone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de téléphone *
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.telephone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+237 6XX XX XX XX"
                  />
                  {errors.telephone && (
                    <p className="text-red-600 text-sm mt-1">{errors.telephone}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    💡 Après validation, vous pourrez ajouter votre position exacte sur la carte
                  </p>
                </div>
              </div>
            )}

            {/* Boutons de navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Précédent
                </button>
              )}
              
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="ml-auto bg-blue-900 text-white px-8 py-2 rounded-lg hover:bg-blue-800"
                >
                  Suivant
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="ml-auto bg-orange-500 text-white px-8 py-2 rounded-lg hover:bg-orange-600 disabled:opacity-50 flex items-center"
                >
                  {loading && <Loader className="w-5 h-5 animate-spin mr-2" />}
                  {loading ? 'Création...' : 'Créer mon profil'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateArtisanProfile;