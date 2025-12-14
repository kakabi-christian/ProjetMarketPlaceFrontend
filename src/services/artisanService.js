// src/services/artisanService.js
import api from '../utils/api';

const artisanService = {
  // === PROFIL ARTISAN ===
  
  // Récupérer le profil de l'artisan connecté
  getMyProfile: () => {
    return api.get('/artisans/me/');
  },

  // Récupérer tous les artisans (public)
  getAllArtisans: (params = {}) => {
    return api.get('/artisans/', { params });
  },

  // Récupérer un artisan par ID (public)
  getArtisanById: (id) => {
    return api.get(`/artisans/${id}/`);
  },

  // Créer le profil artisan
  createProfile: (data) => {
    return api.post('/artisans/', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Modifier le profil artisan
  updateProfile: (id, data) => {
    return api.patch(`/artisans/${id}/`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Activer/Désactiver la visibilité
  toggleVisibility: (id) => {
    return api.patch(`/artisans/${id}/toggle-visibility/`);
  },

  // === PRODUITS ===
  
  // Récupérer les produits d'un artisan
  getProducts: (artisanId) => {
    return api.get(`/artisans/${artisanId}/products/`);
  },

  // Ajouter un produit
  addProduct: (artisanId, data) => {
    return api.post(`/artisans/${artisanId}/products/`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Modifier un produit
  updateProduct: (artisanId, productId, data) => {
    return api.patch(`/artisans/${artisanId}/products/${productId}/`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Supprimer un produit
  deleteProduct: (artisanId, productId) => {
    return api.delete(`/artisans/${artisanId}/products/${productId}/`);
  },

  // === IMAGES ===
  
  // Ajouter des images à la galerie
  addImages: (artisanId, images) => {
    const formData = new FormData();
    images.forEach((image, index) => {
      formData.append(`image_${index}`, image);
    });
    return api.post(`/artisans/${artisanId}/images/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Supprimer une image
  deleteImage: (artisanId, imageId) => {
    return api.delete(`/artisans/${artisanId}/images/${imageId}/`);
  },

  // === CATÉGORIES & RUBRIQUES ===
  
  // Récupérer toutes les catégories
  getCategories: () => {
    return api.get('/categories/');
  },

  // Récupérer les rubriques d'une catégorie
  getRubriques: (categoryId) => {
    return api.get(`/categories/${categoryId}/rubriques/`);
  },

  // === GÉOLOCALISATION ===
  
  // Mettre à jour la localisation
  updateLocation: (id, latitude, longitude, address) => {
    return api.patch(`/artisans/${id}/location/`, {
      latitude,
      longitude,
      adresse: address,
    });
  },

  // === STATISTIQUES ===
  
  // Récupérer les stats de l'artisan
  getStats: (id) => {
    return api.get(`/artisans/${id}/stats/`);
  },
};

export default artisanService;