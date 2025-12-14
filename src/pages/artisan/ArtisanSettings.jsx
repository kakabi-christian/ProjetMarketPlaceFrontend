import React, { useState } from 'react';
import { 
  User, Lock, Bell, Globe, Eye, EyeOff, 
  Save, AlertCircle, CheckCircle, Trash2,
  Shield, Mail, Phone, MapPin, ChevronLeft
} from 'lucide-react';

const ArtisanSettings = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Données du compte
  const [accountData, setAccountData] = useState({
    nom: 'Marie Dupont',
    email: 'marie@atelier.cm',
    telephone: '+237 6XX XX XX XX',
    entreprise: 'Atelier de Marie',
  });

  // Paramètres de sécurité
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Paramètres de notifications
  const [notificationSettings, setNotificationSettings] = useState({
    emailNouveauMessage: true,
    emailNouveauFavori: true,
    emailVueProfil: false,
    emailPromotion: true,
    pushNouveauMessage: true,
    pushNouveauFavori: true,
  });

  // Paramètres de confidentialité
  const [privacySettings, setPrivacySettings] = useState({
    profilPublic: true,
    afficherTelephone: true,
    afficherEmail: false,
    afficherAdresse: true,
  });

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccountData(prev => ({ ...prev, [name]: value }));
  };

  const handleSecurityChange = (e) => {
    const { name, value } = e.target;
    setSecurityData(prev => ({ ...prev, [name]: value }));
  };

  const handleNotificationToggle = (setting) => {
    setNotificationSettings(prev => ({ ...prev, [setting]: !prev[setting] }));
  };

  const handlePrivacyToggle = (setting) => {
    setPrivacySettings(prev => ({ ...prev, [setting]: !prev[setting] }));
  };

  const handleSaveAccount = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    // TODO: Appel API
    await new Promise(resolve => setTimeout(resolve, 1500));

    setMessage({ type: 'success', text: 'Informations mises à jour avec succès !' });
    setSaving(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    if (securityData.newPassword !== securityData.confirmPassword) {
      setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas' });
      setSaving(false);
      return;
    }

    if (securityData.newPassword.length < 8) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 8 caractères' });
      setSaving(false);
      return;
    }

    // TODO: Appel API
    await new Promise(resolve => setTimeout(resolve, 1500));

    setMessage({ type: 'success', text: 'Mot de passe modifié avec succès !' });
    setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setSaving(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleSaveNotifications = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setMessage({ type: 'success', text: 'Préférences de notifications enregistrées !' });
    setSaving(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleSavePrivacy = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setMessage({ type: 'success', text: 'Paramètres de confidentialité enregistrés !' });
    setSaving(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('⚠️ ATTENTION : Cette action est irréversible. Voulez-vous vraiment supprimer votre compte définitivement ?')) {
      if (window.confirm('Êtes-vous absolument certain ? Toutes vos données seront perdues.')) {
        // TODO: Appel API pour supprimer le compte
        alert('Compte supprimé. Vous allez être redirigé...');
        // navigate('/');
      }
    }
  };

  const tabs = [
    { id: 'account', label: 'Mon compte', icon: User },
    { id: 'security', label: 'Sécurité', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Confidentialité', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Retour
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Paramètres et confidentialité</h1>
          <p className="text-gray-600 mt-2">Gérez vos informations personnelles et vos préférences</p>
        </div>

        {/* Message de succès/erreur */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Navigation tabs */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-900 border-l-4 border-blue-900'
                        : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contenu */}
          <div className="lg:col-span-3">
            {/* Onglet Mon compte */}
            {activeTab === 'account' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations du compte</h2>
                
                <div className="space-y-6">
                  {/* Nom complet */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="nom"
                        value={accountData.nom}
                        onChange={handleAccountChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Nom entreprise */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom de l'entreprise *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="entreprise"
                        value={accountData.entreprise}
                        onChange={handleAccountChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adresse email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={accountData.email}
                        onChange={handleAccountChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Téléphone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Numéro de téléphone *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="telephone"
                        value={accountData.telephone}
                        onChange={handleAccountChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveAccount}
                    disabled={saving}
                    className="w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center justify-center"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </button>
                </div>
              </div>
            )}

            {/* Onglet Sécurité */}
            {activeTab === 'security' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Sécurité et mot de passe</h2>
                
                <div className="space-y-6">
                  {/* Mot de passe actuel */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mot de passe actuel *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="currentPassword"
                        value={securityData.currentPassword}
                        onChange={handleSecurityChange}
                        className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Nouveau mot de passe */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nouveau mot de passe *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        name="newPassword"
                        value={securityData.newPassword}
                        onChange={handleSecurityChange}
                        className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Minimum 8 caractères</p>
                  </div>

                  {/* Confirmer mot de passe */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirmer le nouveau mot de passe *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="password"
                        name="confirmPassword"
                        value={securityData.confirmPassword}
                        onChange={handleSecurityChange}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleChangePassword}
                    disabled={saving}
                    className="w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center justify-center"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    {saving ? 'Modification...' : 'Modifier le mot de passe'}
                  </button>
                </div>
              </div>
            )}

            {/* Onglet Notifications */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Préférences de notifications</h2>
                
                <div className="space-y-6">
                  {/* Email notifications */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <Mail className="w-5 h-5 mr-2" />
                      Notifications par email
                    </h3>
                    <div className="space-y-3 ml-7">
                      <ToggleSwitch
                        label="Nouveau message"
                        checked={notificationSettings.emailNouveauMessage}
                        onChange={() => handleNotificationToggle('emailNouveauMessage')}
                      />
                      <ToggleSwitch
                        label="Ajout en favori"
                        checked={notificationSettings.emailNouveauFavori}
                        onChange={() => handleNotificationToggle('emailNouveauFavori')}
                      />
                      <ToggleSwitch
                        label="Vue de profil"
                        checked={notificationSettings.emailVueProfil}
                        onChange={() => handleNotificationToggle('emailVueProfil')}
                      />
                      <ToggleSwitch
                        label="Promotions et nouveautés"
                        checked={notificationSettings.emailPromotion}
                        onChange={() => handleNotificationToggle('emailPromotion')}
                      />
                    </div>
                  </div>

                  {/* Push notifications */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <Bell className="w-5 h-5 mr-2" />
                      Notifications push
                    </h3>
                    <div className="space-y-3 ml-7">
                      <ToggleSwitch
                        label="Nouveau message"
                        checked={notificationSettings.pushNouveauMessage}
                        onChange={() => handleNotificationToggle('pushNouveauMessage')}
                      />
                      <ToggleSwitch
                        label="Ajout en favori"
                        checked={notificationSettings.pushNouveauFavori}
                        onChange={() => handleNotificationToggle('pushNouveauFavori')}
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSaveNotifications}
                    disabled={saving}
                    className="w-full bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center justify-center"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    {saving ? 'Enregistrement...' : 'Enregistrer les préférences'}
                  </button>
                </div>
              </div>
            )}

            {/* Onglet Confidentialité */}
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Confidentialité et visibilité</h2>
                  
                  <div className="space-y-4">
                    <ToggleSwitch
                      label="Profil public"
                      description="Votre profil est visible par tous les utilisateurs"
                      checked={privacySettings.profilPublic}
                      onChange={() => handlePrivacyToggle('profilPublic')}
                    />
                    <ToggleSwitch
                      label="Afficher mon numéro de téléphone"
                      description="Les clients peuvent voir votre numéro"
                      checked={privacySettings.afficherTelephone}
                      onChange={() => handlePrivacyToggle('afficherTelephone')}
                    />
                    <ToggleSwitch
                      label="Afficher mon email"
                      description="Les clients peuvent voir votre email"
                      checked={privacySettings.afficherEmail}
                      onChange={() => handlePrivacyToggle('afficherEmail')}
                    />
                    <ToggleSwitch
                      label="Afficher mon adresse"
                      description="Votre adresse complète est visible"
                      checked={privacySettings.afficherAdresse}
                      onChange={() => handlePrivacyToggle('afficherAdresse')}
                    />
                  </div>

                  <button
                    onClick={handleSavePrivacy}
                    disabled={saving}
                    className="w-full mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium disabled:opacity-50 flex items-center justify-center"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    {saving ? 'Enregistrement...' : 'Enregistrer les paramètres'}
                  </button>
                </div>

                {/* Zone dangereuse */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Zone dangereuse
                  </h3>
                  <p className="text-sm text-red-700 mb-4">
                    La suppression de votre compte est définitive et irréversible. Toutes vos données seront perdues.
                  </p>
                  <button
                    onClick={handleDeleteAccount}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-medium flex items-center"
                  >
                    <Trash2 className="w-5 h-5 mr-2" />
                    Supprimer mon compte définitivement
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant Toggle Switch réutilisable
const ToggleSwitch = ({ label, description, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex-1">
        <p className="font-medium text-gray-900">{label}</p>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-orange-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};

export default ArtisanSettings;