import React, { useState, useEffect } from 'react';
import { 
  Plus, Edit, Trash2, Eye, Package, Image,
  X, Upload, Loader, Save, Search, Filter, Grid, List,
  ChevronLeft, DollarSign, Tag
} from 'lucide-react';

// Composant principal - Liste des produits
const ProductsManagement = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setTimeout(() => {
      setProducts([
        {
          id: 1,
          nom: 'Coupe Femme Classique',
          description: 'Coupe et brushing pour cheveux mi-longs',
          prix: 5000,
          categorie: 'Coiffure',
          images: [],
          disponible: true,
          date_creation: '2024-12-01'
        },
        {
          id: 2,
          nom: 'Maquillage Mariage',
          description: 'Maquillage complet pour mariée avec essai',
          prix: 25000,
          categorie: 'Maquillage',
          images: [],
          disponible: true,
          date_creation: '2024-12-05'
        },
        {
          id: 3,
          nom: 'Coloration Complète',
          description: 'Coloration des racines aux pointes',
          prix: 15000,
          categorie: 'Coiffure',
          images: [],
          disponible: false,
          date_creation: '2024-11-20'
        }
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    
    setProducts(products.filter(p => p.id !== productId));
    alert('Produit supprimé avec succès');
  };

  const handleToggleAvailability = async (productId) => {
    setProducts(products.map(p => 
      p.id === productId ? { ...p, disponible: !p.disponible } : p
    ));
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.categorie === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Coiffure', 'Maquillage', 'Manucure', 'Pédicure'];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="w-8 h-8 animate-spin text-blue-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mes Produits</h1>
              <p className="text-gray-600 mt-1">
                {products.length} produit{products.length > 1 ? 's' : ''} au total
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium flex items-center justify-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Ajouter un produit
            </button>
          </div>

          <div className="mt-6 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 border-l ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {products.length === 0 ? 'Aucun produit' : 'Aucun résultat'}
            </h3>
            <p className="text-gray-600 mb-6">
              {products.length === 0 
                ? 'Commencez par ajouter votre premier produit'
                : 'Essayez de modifier vos critères de recherche'}
            </p>
            {products.length === 0 && (
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium inline-flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Ajouter mon premier produit
              </button>
            )}
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={setEditingProduct}
                onDelete={handleDelete}
                onToggleAvailability={handleToggleAvailability}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map(product => (
              <ProductListItem
                key={product.id}
                product={product}
                onEdit={setEditingProduct}
                onDelete={handleDelete}
                onToggleAvailability={handleToggleAvailability}
              />
            ))}
          </div>
        )}
      </div>

      {showAddModal && (
        <ProductFormModal
          onClose={() => setShowAddModal(false)}
          onSave={(newProduct) => {
            setProducts([...products, { ...newProduct, id: Date.now() }]);
            setShowAddModal(false);
            alert('Produit ajouté avec succès !');
          }}
          categories={categories}
        />
      )}

      {editingProduct && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={(updatedProduct) => {
            setProducts(products.map(p => 
              p.id === editingProduct.id ? updatedProduct : p
            ));
            setEditingProduct(null);
            alert('Produit modifié avec succès !');
          }}
          categories={categories}
        />
      )}
    </div>
  );
};

const ProductCard = ({ product, onEdit, onDelete, onToggleAvailability }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.nom}
            className="w-full h-full object-cover"
          />
        ) : (
          <Image className="w-16 h-16 text-gray-400" />
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg">{product.nom}</h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            product.disponible 
              ? 'bg-green-100 text-green-700' 
              : 'bg-gray-100 text-gray-700'
          }`}>
            {product.disponible ? 'Disponible' : 'Indisponible'}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-orange-500 font-bold text-xl">
            {product.prix.toLocaleString()} FCFA
          </span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {product.categorie}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleAvailability(product.id)}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
              product.disponible
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {product.disponible ? 'Masquer' : 'Activer'}
          </button>
          <button
            onClick={() => onEdit(product)}
            className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductListItem = ({ product, onEdit, onDelete, onToggleAvailability }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition p-4">
      <div className="flex items-center gap-4">
        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.nom}
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <Image className="w-8 h-8 text-gray-400" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{product.nom}</h3>
              <p className="text-gray-600 text-sm mt-1 line-clamp-1">
                {product.description}
              </p>
            </div>
            <span className={`ml-4 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
              product.disponible 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              {product.disponible ? 'Disponible' : 'Indisponible'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-orange-500 font-bold text-lg">
              {product.prix.toLocaleString()} FCFA
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {product.categorie}
            </span>
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onToggleAvailability(product.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              product.disponible
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {product.disponible ? 'Masquer' : 'Activer'}
          </button>
          <button
            onClick={() => onEdit(product)}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductFormModal = ({ product, onClose, onSave, categories }) => {
  const [saving, setSaving] = useState(false);
  const [imagePreviews, setImagePreviews] = useState(product?.images || []);
  const [formData, setFormData] = useState({
    nom: product?.nom || '',
    description: product?.description || '',
    prix: product?.prix || '',
    categorie: product?.categorie || '',
    disponible: product?.disponible ?? true,
    images: []
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (imagePreviews.length + files.length > 5) {
      setErrors(prev => ({ ...prev, images: 'Maximum 5 images' }));
      return;
    }

    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, images: 'Fichiers image uniquement' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, images: 'Taille max: 5MB par image' }));
        return;
      }
    });

    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImagePreviews([...imagePreviews, ...newPreviews]);
    setFormData(prev => ({ ...prev, images: [...prev.images, ...files] }));
    setErrors(prev => ({ ...prev, images: '' }));
  };

  const removeImage = (index) => {
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    const newImages = formData.images.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = 'Nom requis';
    if (!formData.description.trim()) newErrors.description = 'Description requise';
    if (!formData.prix || formData.prix <= 0) newErrors.prix = 'Prix valide requis';
    if (!formData.categorie) newErrors.categorie = 'Catégorie requise';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onSave({
      ...product,
      ...formData,
      prix: parseFloat(formData.prix),
      images: imagePreviews,
      date_creation: product?.date_creation || new Date().toISOString()
    });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {product ? 'Modifier le produit' : 'Nouveau produit'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Images du produit (max 5)
            </label>
            
            <div className="grid grid-cols-5 gap-4">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative aspect-square">
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {imagePreviews.length < 5 && (
                <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition">
                  <div className="text-center">
                    <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                    <span className="text-xs text-gray-500">Ajouter</span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            {errors.images && <p className="text-red-600 text-sm mt-2">{errors.images}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du produit *
            </label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg ${
                errors.nom ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ex: Coupe Femme Classique"
            />
            {errors.nom && <p className="text-red-600 text-sm mt-1">{errors.nom}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`w-full px-4 py-2 border rounded-lg ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Décrivez votre produit en détail..."
            />
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix (FCFA) *
              </label>
              <input
                type="number"
                name="prix"
                value={formData.prix}
                onChange={handleChange}
                min="0"
                step="100"
                className={`w-full px-4 py-2 border rounded-lg ${
                  errors.prix ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="5000"
              />
              {errors.prix && <p className="text-red-600 text-sm mt-1">{errors.prix}</p>}
            </div>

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
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.categorie && <p className="text-red-600 text-sm mt-1">{errors.categorie}</p>}
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="disponible"
              checked={formData.disponible}
              onChange={handleChange}
              className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
            />
            <label className="ml-2 text-sm font-medium text-gray-700">
              Produit disponible à la vente
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="bg-orange-500 text-white px-8 py-2 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center"
            >
              {saving ? (
                <>
                  <Loader className="w-5 h-5 animate-spin mr-2" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  {product ? 'Enregistrer' : 'Créer le produit'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsManagement;