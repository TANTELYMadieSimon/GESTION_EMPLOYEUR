import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

// Traductions complètes
const translations = {
  fr: {
    // Navigation
    dashboard: 'Tableau de Bord',
    employees: 'Employés',
    statistics: 'Statistiques',
    settings: 'Paramètres',
    help: 'Aide',
    
    // Aide
    helpTitle: 'Aide & Support',
    helpSubtitle: 'Posez vos questions à notre assistant IA',
    quickGuide: 'Guide rapide',
    goToEmployees: 'Allez dans',
    manageList: 'pour gérer votre liste',
    dashboardShows: 'Le',
    showsKeyIndicators: 'montre les indicateurs clés',
    statisticsShow: 'Les',
    showGraphs: 'affichent les graphiques',
    settingsAllow: 'Les',
    allowCustomize: 'permettent de personnaliser',
    contact: 'Contact',
    needMoreHelp: 'Besoin d\'aide supplémentaire ?',
    assistantRH: 'Assistant RH IA',
    online: 'En ligne - Prêt à vous aider',
    suggestedQuestions: 'Questions suggérées :',
    askQuestion: 'Posez votre question sur la gestion RH...',
    welcomeMessage: 'Bonjour ! Je suis votre assistant RH. Posez-moi vos questions sur la gestion des employés, le calcul des salaires, ou l\'utilisation de l\'application.',
    
    // Dashboard
    totalEmployees: 'Employés',
    totalSalary: 'Total salariale',
    minSalary: 'Salaire minimale',
    maxSalary: 'Salaire maximale',
    salaryDistribution: 'Distribution des Salaires',
    
    // Employés
    addEmployee: 'Ajouter un employé',
    editEmployee: 'Modifier l\'employé',
    deleteEmployee: 'Supprimer l\'employé',
    searchEmployee: 'Rechercher un employé...',
    employeeList: 'Listes Employés',
    name: 'Nom',
    days: 'Jours',
    rate: 'Taux',
    salary: 'Salaire',
    actions: 'Actions',
    noEmployees: 'Aucun employé trouvé',
    addFirstEmployee: 'Ajoutez votre premier employé',
    fullName: 'Nom complet',
    numberOfDays: 'Nombre de jours',
    dailyRate: 'Taux journalier (Ar)',
    add: 'Ajouter',
    edit: 'Modifier',
    delete: 'Supprimer',
    cancel: 'Annuler',
    confirmDelete: 'Voulez-vous vraiment supprimer cet employé ?',
    irreversible: 'Cette action est irréversible.',
    totalEmployees_footer: 'employé(s)',
    
    // Paramètres
    appearance: 'Apparence',
    theme: 'Thème',
    lightMode: 'Clair',
    darkMode: 'Sombre',
    systemMode: 'Système',
    fontSize: 'Taille de police',
    small: 'Petit',
    medium: 'Moyen',
    large: 'Grand',
    language: 'Langue',
    french: 'Français',
    english: 'Anglais',
    malagasy: 'Malgache',
    currency_title: 'Devise',
    ariary: 'Ariary',
    euro: 'Euro',
    dollar: 'Dollar',
    notifications: 'Notifications',
    sound: 'Son',
    animations: 'Animations',
    save: 'Enregistrer',
    reset: 'Réinitialiser',
    saveSuccess: 'Paramètres enregistrés avec succès !',
    language_region: 'Langue & Région',
    personalize: 'Personnalisez votre expérience',
    alerts: 'Alertes et rappels',
    soundEffects: 'Effets sonores',
    smoothTransitions: 'Transitions fluides',
    
    // PDF
    pdfExport: 'PDF exporté avec succès',
    employeePDF: 'Liste des Employes',
    generatedOn: 'Généré le',
    salaryRecap: 'Récapitulatif des Salaires',
    totalSalaryRecap: 'Salaire Total',
    minSalaryRecap: 'Salaire Minimum',
    maxSalaryRecap: 'Salaire Maximum',
    
    // Succès
    addedSuccess: 'Ajouté avec succès',
    modifiedSuccess: 'Modifié avec succès',
    deletedSuccess: 'Supprimé avec succès',
    errorOccurred: 'Erreur lors de l\'opération',
    
    // Statistiques
    hrStatistics: 'Statistiques RH',
    detailedAnalysis: 'Analyse détaillée des salaires',
    totalHeadcount: 'Effectif total',
    averageSalary: 'Salaire moyen',
    
    // Général
    loading: 'Chargement...',
    exportPDF: 'PDF',
    newEmployee: 'Nouvel employé',
    days_worked: 'jours',
    perDay: '/jour',
    overview: 'Vue d\'ensemble des indicateurs RH',
  },
  
  en: {
    // Navigation
    dashboard: 'Dashboard',
    employees: 'Employees',
    statistics: 'Statistics',
    settings: 'Settings',
    help: 'Help',
    
    // Aide
    helpTitle: 'Help & Support',
    helpSubtitle: 'Ask your questions to our AI assistant',
    quickGuide: 'Quick Guide',
    goToEmployees: 'Go to',
    manageList: 'to manage your list',
    dashboardShows: 'The',
    showsKeyIndicators: 'shows key indicators',
    statisticsShow: 'The',
    showGraphs: 'show graphs',
    settingsAllow: 'The',
    allowCustomize: 'allow customization',
    contact: 'Contact',
    needMoreHelp: 'Need more help?',
    assistantRH: 'RH AI Assistant',
    online: 'Online - Ready to help',
    suggestedQuestions: 'Suggested questions:',
    askQuestion: 'Ask your question about HR management...',
    welcomeMessage: 'Hello! I am your HR assistant. Ask me questions about employee management, salary calculation, or how to use the application.',
    
    // Dashboard
    totalEmployees: 'Employees',
    totalSalary: 'Total Salary',
    minSalary: 'Minimum Salary',
    maxSalary: 'Maximum Salary',
    salaryDistribution: 'Salary Distribution',
    
    // Employés
    addEmployee: 'Add Employee',
    editEmployee: 'Edit Employee',
    deleteEmployee: 'Delete Employee',
    searchEmployee: 'Search an employee...',
    employeeList: 'Employee List',
    name: 'Name',
    days: 'Days',
    rate: 'Rate',
    salary: 'Salary',
    actions: 'Actions',
    noEmployees: 'No employees found',
    addFirstEmployee: 'Add your first employee',
    fullName: 'Full Name',
    numberOfDays: 'Number of days',
    dailyRate: 'Daily rate (Ar)',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    confirmDelete: 'Are you sure you want to delete this employee?',
    irreversible: 'This action is irreversible.',
    totalEmployees_footer: 'employee(s)',
    
    // Paramètres
    appearance: 'Appearance',
    theme: 'Theme',
    lightMode: 'Light',
    darkMode: 'Dark',
    systemMode: 'System',
    fontSize: 'Font Size',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    language: 'Language',
    french: 'French',
    english: 'English',
    malagasy: 'Malagasy',
    currency_title: 'Currency',
    ariary: 'Ariary',
    euro: 'Euro',
    dollar: 'Dollar',
    notifications: 'Notifications',
    sound: 'Sound',
    animations: 'Animations',
    save: 'Save',
    reset: 'Reset',
    saveSuccess: 'Settings saved successfully!',
    language_region: 'Language & Region',
    personalize: 'Personalize your experience',
    alerts: 'Alerts and reminders',
    soundEffects: 'Sound effects',
    smoothTransitions: 'Smooth transitions',
    
    // PDF
    pdfExport: 'PDF exported successfully',
    employeePDF: 'Employee List',
    generatedOn: 'Generated on',
    salaryRecap: 'Salary Summary',
    totalSalaryRecap: 'Total Salary',
    minSalaryRecap: 'Minimum Salary',
    maxSalaryRecap: 'Maximum Salary',
    
    // Succès
    addedSuccess: 'Added successfully',
    modifiedSuccess: 'Modified successfully',
    deletedSuccess: 'Deleted successfully',
    errorOccurred: 'Error occurred',
    
    // Statistiques
    hrStatistics: 'HR Statistics',
    detailedAnalysis: 'Detailed salary analysis',
    totalHeadcount: 'Total Headcount',
    averageSalary: 'Average Salary',
    
    // Général
    loading: 'Loading...',
    exportPDF: 'PDF',
    newEmployee: 'New Employee',
    days_worked: 'days',
    perDay: '/day',
    overview: 'HR indicators overview',
  },
  
  mg: {
    // Navigation
    dashboard: 'Tabilao',
    employees: 'Mpiasa',
    statistics: 'Statistika',
    settings: 'Fikirana',
    help: 'Fanampiana',
    
    // Aide
    helpTitle: 'Fanampiana & Fanohanana',
    helpSubtitle: 'Mametraha fanontaniana amin\'ny mpanampy IA',
    quickGuide: 'Torolalana haingana',
    goToEmployees: 'Mandehana any amin\'ny',
    manageList: 'mba hitantana ny lisitrao',
    dashboardShows: 'Ny',
    showsKeyIndicators: 'dia mampiseho ireo tondro manan-danja',
    statisticsShow: 'Ny',
    showGraphs: 'dia mampiseho sary',
    settingsAllow: 'Ny',
    allowCustomize: 'dia mamela ny fampiasa manokana',
    contact: 'Fifandraisana',
    needMoreHelp: 'Mila fanampiana fanampiny?',
    assistantRH: 'Mpanampy RH IA',
    online: 'An-tserasera - Vonona hanampy',
    suggestedQuestions: 'Fanontaniana atolotra:',
    askQuestion: 'Mametraha fanontaniana momba ny fitantanana RH...',
    welcomeMessage: 'Salama! Izaho no mpanampy RH anao. Mametraha fanontaniana momba ny fitantanana mpiasa, fikajiana karama, na ny fampiasana ny fampiharana.',
    
    // Dashboard
    totalEmployees: 'Mpiasa',
    totalSalary: 'Totaly karama',
    minSalary: 'Karama farany ambany',
    maxSalary: 'Karama farany ambony',
    salaryDistribution: 'Fizarana karama',
    
    // Employés
    addEmployee: 'Hanampy mpiasa',
    editEmployee: 'Hanova mpiasa',
    deleteEmployee: 'Hamafa mpiasa',
    searchEmployee: 'Hitady mpiasa...',
    employeeList: 'Lisitry ny mpiasa',
    name: 'Anarana',
    days: 'Andro',
    rate: 'Taha',
    salary: 'Karama',
    actions: 'Hetsika',
    noEmployees: 'Tsy misy mpiasa hita',
    addFirstEmployee: 'Ampio mpiasa voalohany',
    fullName: 'Anarana feno',
    numberOfDays: 'Isan\'ny andro',
    dailyRate: 'Taha isan\'andro (Ar)',
    add: 'Ampio',
    edit: 'Hanova',
    delete: 'Hamafa',
    cancel: 'Hiala',
    confirmDelete: 'Tena te hamafa ity mpiasa ity ve ianao?',
    irreversible: 'Tsy azo ivalozana ity hetsika ity.',
    totalEmployees_footer: 'mpiasa',
    
    // Paramètres
    appearance: 'Fisehoana',
    theme: 'Loko',
    lightMode: 'Mazava',
    darkMode: 'Maizina',
    systemMode: 'Araka ny fitaovana',
    fontSize: 'Haben\'ny soratra',
    small: 'Kely',
    medium: 'Antonony',
    large: 'Lehibe',
    language: 'Fiteny',
    french: 'Frantsay',
    english: 'Anglisy',
    malagasy: 'Malagasy',
    currency_title: 'Vola',
    ariary: 'Ariary',
    euro: 'Euro',
    dollar: 'Dollar',
    notifications: 'Fampandrenesana',
    sound: 'Feo',
    animations: 'Animation',
    save: 'Tehirizo',
    reset: 'Avereno',
    saveSuccess: 'Voatahiry tsara ny fikirana!',
    language_region: 'Fiteny & Faritra',
    personalize: 'Amboary ny traikefanao',
    alerts: 'Fampandrenesana sy fampahatsiahivana',
    soundEffects: 'Feo',
    smoothTransitions: 'Fiovaovana malefaka',
    
    // PDF
    pdfExport: 'Voatahiry anaty PDF',
    employeePDF: 'Lisitry ny mpiasa',
    generatedOn: 'Natao tamin\'ny',
    salaryRecap: 'Famintinana ny karama',
    totalSalaryRecap: 'Totaly karama',
    minSalaryRecap: 'Karama farany ambany',
    maxSalaryRecap: 'Karama farany ambony',
    
    // Succès
    addedSuccess: 'Voampy tsara',
    modifiedSuccess: 'Novaina tsara',
    deletedSuccess: 'Vofafa tsara',
    errorOccurred: 'Nisy hadisoana',
    
    // Statistiques
    hrStatistics: 'Statistika RH',
    detailedAnalysis: 'Fanadihadiana amin\'ny antsipiriany',
    totalHeadcount: 'Isan\'ny mpiasa',
    averageSalary: 'Salam-panondroana karama',
    
    // Général
    loading: 'Miandry...',
    exportPDF: 'PDF',
    newEmployee: 'Mpiasa vaovao',
    days_worked: 'andro',
    perDay: '/andro',
    overview: 'Topi-maso ny tondro HR',
  }
}
export const SettingsProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('language') || 'fr';
  });
  
  const [currency, setCurrencyState] = useState(() => {
    return localStorage.getItem('currency') || 'MGA';
  });
  
  const [fontSize, setFontSizeState] = useState(() => {
    return localStorage.getItem('fontSize') || 'medium';
  });
  
  const [notifications, setNotificationsState] = useState(() => {
    return localStorage.getItem('notifications') !== 'false';
  });
  
  const [sound, setSoundState] = useState(() => {
    return localStorage.getItem('sound') !== 'false';
  });
  
  const [animations, setAnimationsState] = useState(() => {
    return localStorage.getItem('animations') !== 'false';
  });

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('language', language);
    localStorage.setItem('currency', currency);
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('notifications', notifications);
    localStorage.setItem('sound', sound);
    localStorage.setItem('animations', animations);
    
    // Appliquer la taille de police globalement
    document.documentElement.classList.remove('text-sm', 'text-base', 'text-lg');
    switch(fontSize) {
      case 'small':
        document.documentElement.classList.add('text-sm');
        break;
      case 'medium':
        document.documentElement.classList.add('text-base');
        break;
      case 'large':
        document.documentElement.classList.add('text-lg');
        break;
    }
  }, [language, currency, fontSize, notifications, sound, animations]);

  // Fonction de traduction
  const t = (key) => {
    return translations[language]?.[key] || translations.fr[key] || key;
  };

  // Raccourci pour le code langue
  const lang = language;

  const setLanguage = (lang) => {
    setLanguageState(lang);
  };

  const setCurrency = (curr) => {
    setCurrencyState(curr);
  };

  const setFontSize = (size) => {
    setFontSizeState(size);
  };

  const setNotifications = (value) => {
    setNotificationsState(value);
  };

  const setSound = (value) => {
    setSoundState(value);
  };

  const setAnimations = (value) => {
    setAnimationsState(value);
  };

  const resetSettings = () => {
    setLanguageState('fr');
    setCurrencyState('MGA');
    setFontSizeState('medium');
    setNotificationsState(true);
    setSoundState(true);
    setAnimationsState(true);
  };

  return (
    <SettingsContext.Provider value={{
      language,
      lang,
      currency,
      fontSize,
      notifications,
      sound,
      animations,
      t,
      setLanguage,
      setCurrency,
      setFontSize,
      setNotifications,
      setSound,
      setAnimations,
      resetSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

export default SettingsContext;