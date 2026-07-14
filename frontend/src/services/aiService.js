import axios from 'axios';

const AI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Mots-clés autorisés (ce qui concerne l'application)
const allowedTopics = [
  // Français
  'employé', 'employer', 'salarié', 'salaire', 'ajouter', 'modifier', 'supprimer',
  'pdf', 'exporter', 'langue', 'langage', 'paramètre', 'thème', 'sombre', 'clair',
  'statistique', 'graphique', 'tableau', 'bord', 'dashboard', 'taux', 'journalier',
  'jour', 'ariary', 'mga', 'calcul', 'calculer', 'aide', 'application', 'gestion',
  'rh', 'bonjour', 'salut', 'merci', 'aurevoir', 'qui es-tu', 'comment ça va',
  'hello', 'hi', 'thanks', 'goodbye', 'bye',
  // Anglais
  'employee', 'salary', 'add', 'edit', 'delete', 'export', 'language', 'theme',
  'dark', 'light', 'statistics', 'chart', 'rate', 'daily', 'day', 'help',
  // Malgache
  'mpiasa', 'karama', 'hanampy', 'hanova', 'hamafa', 'fiteny', 'loko',
  'statistika', 'taha', 'andro', 'fanampiana', 'manao ahoana', 'salama',
  'misaotra', 'veloma',
];

// Vérifie si la question est dans le sujet
const isQuestionAllowed = (question) => {
  const lowerQuestion = question.toLowerCase();
  return allowedTopics.some(topic => lowerQuestion.includes(topic));
};

// Réponses "hors sujet" en 3 langues
const outOfTopicResponses = {
  fr: '🚫 **Désolé, je ne peux pas répondre à cette question.**\n\nJe suis un assistant spécialisé dans la gestion RH et l\'utilisation de l\'application **Gestion RH**.\n\n✅ Voici ce sur quoi je peux vous aider :\n• 📝 Gérer les employés (ajouter, modifier, supprimer)\n• 💰 Calculer les salaires\n• 📄 Exporter des PDF\n• 🌍 Changer la langue\n• 🎨 Personnaliser le thème\n• 📊 Consulter les statistiques\n\n💬 Essayez de me poser une question sur ces sujets !',
  en: '🚫 **Sorry, I cannot answer this question.**\n\nI am a specialized assistant for HR management and using the **Gestion RH** application.\n\n✅ Here is what I can help you with:\n• 📝 Manage employees (add, edit, delete)\n• 💰 Calculate salaries\n• 📄 Export PDFs\n• 🌍 Change the language\n• 🎨 Customize the theme\n• 📊 View statistics\n\n💬 Try asking me a question about these topics!',
  mg: '🚫 **Miala tsiny, tsy afaka mamaly ity fanontaniana ity aho.**\n\nMpanampy manokana amin\'ny fitantanana RH sy fampiasana ny fampiharana **Gestion RH** aho.\n\n✅ Ireto ny azoko ampiana anao:\n• 📝 Mitantana mpiasa (manampy, manova, mamafa)\n• 💰 Mikajy karama\n• 📄 Manondrana PDF\n• 🌍 Manova fiteny\n• 🎨 Mampifanaraka ny loko\n• 📊 Mijery statistika\n\n💬 Andramo mametraka fanontaniana momba ireo lohahevitra ireo!'
};

// Version avec API OpenAI réelle
export const askAI = async (question, language = 'fr') => {
  // Vérifie si la question est autorisée
  if (!isQuestionAllowed(question)) {
    return {
      success: true,
      answer: outOfTopicResponses[language] || outOfTopicResponses.fr
    };
  }

  try {
    const systemPrompts = {
      fr: `Tu es un assistant RH STRICT pour une application de gestion des employés et des salaires à Madagascar. 
RÈGLE IMPORTANTE : Tu dois UNIQUEMENT répondre aux questions concernant :
- La gestion des employés (ajout, modification, suppression)
- Le calcul des salaires (Salaire = Jours × Taux journalier en Ariary MGA)
- L'export PDF
- Le changement de langue (Français, English, Malagasy)
- Les statistiques et graphiques
- Les paramètres de l'application (thème, notifications, etc.)

Si on te pose une question HORS de ces sujets (comme la météo, la politique, le sport, etc.), réponds poliment que tu ne peux répondre qu'aux questions sur l'application Gestion RH. Réponds en FRANÇAIS avec des emojis.`,

      en: `You are a STRICT HR assistant for an employee and salary management application in Madagascar.
IMPORTANT RULE: You must ONLY answer questions about:
- Employee management (add, edit, delete)
- Salary calculation (Salary = Days × Daily rate in Ariary MGA)
- PDF export
- Language change (French, English, Malagasy)
- Statistics and charts
- Application settings (theme, notifications, etc.)

If asked about topics OUTSIDE these subjects (weather, politics, sports, etc.), politely respond that you can only answer questions about the Gestion RH application. Answer in ENGLISH with emojis.`,

      mg: `Mpanampy HR HENJANA ho an'ny fampiharana fitantanana mpiasa sy karama eto Madagasikara ianao.
FITSIPIKA MANAN-DANJA: Tsy maintsy mamaly FOTSINY ny fanontaniana momba ireto ianao:
- Fitantanana mpiasa (manampy, manova, mamafa)
- Fikajiana karama (Karama = Andro × Taha isan'andro amin'ny Ariary MGA)
- Fanondranana PDF
- Fanovana fiteny (Frantsay, Anglisy, Malagasy)
- Statistika sy sary
- Fikirana fampiharana (loko, fampandrenesana, sns.)

Raha misy manontany LAVITRA an'ireo lohahevitra ireo (toy ny toetr'andro, politika, fanatanjahantena, sns.), valio am-panajana fa tsy afaka mamafa afa-tsy fanontaniana momba ny fampiharana Gestion RH ianao. Valio amin'ny teny MALAGASY miaraka amin'ny emojis.`
    };

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: systemPrompts[language] || systemPrompts.fr
          },
          {
            role: 'user',
            content: question
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${AI_API_KEY}`
        }
      }
    );

    return {
      success: true,
      answer: response.data.choices[0].message.content
    };
  } catch (error) {
    console.error('Erreur API OpenAI:', error);
    return askAISimulated(question, language);
  }
};

// Version simulée MULTILINGUE (fallback)
export const askAISimulated = async (question, language = 'fr') => {
  await new Promise(resolve => setTimeout(resolve, 800));

  // Vérifie si la question est autorisée
  if (!isQuestionAllowed(question)) {
    return {
      success: true,
      answer: outOfTopicResponses[language] || outOfTopicResponses.fr
    };
  }

  const lowerQuestion = question.toLowerCase();

  const responses = {
    'bonjour': {
      fr: '👋 Bonjour ! Je suis votre assistant RH. Comment puis-je vous aider aujourd\'hui ?',
      en: '👋 Hello! I am your HR assistant. How can I help you today?',
      mg: '👋 Salama! Izaho no mpanampy HR anao. Inona no azoko ampiana anao androany?'
    },
    'salut': {
      fr: '👋 Salut ! Je suis là pour vous aider avec la gestion RH. Que voulez-vous savoir ?',
      en: '👋 Hi! I\'m here to help you with HR management. What would you like to know?',
      mg: '👋 Manao ahoana! Eto aho hanampy anao amin\'ny fitantanana RH. Inona no tianao ho fantatra?'
    },
    'comment ça va': {
      fr: '😊 Je vais très bien, merci ! Toujours prêt à vous aider avec la gestion RH. Et vous, comment puis-je vous être utile ?',
      en: '😊 I\'m doing great, thank you! Always ready to help with HR management. How can I assist you?',
      mg: '😊 Tsara be aho, misaotra! Vonona foana hanampy anao amin\'ny fitantanana RH. Ahoana no azoko ampiana anao?'
    },
    'merci': {
      fr: '😊 Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions sur Gestion RH.',
      en: '😊 You\'re welcome! Don\'t hesitate if you have other questions about Gestion RH.',
      mg: '😊 Tsy misy fisaorana! Aza misalasala raha manana fanontaniana hafa momba ny Gestion RH.'
    },
    'aurevoir': {
      fr: '👋 Au revoir ! Bonne continuation avec Gestion RH !',
      en: '👋 Goodbye! Good luck with Gestion RH!',
      mg: '👋 Veloma! Mirary soa amin\'ny Gestion RH!'
    },
    'qui es-tu': {
      fr: '🤖 Je suis l\'assistant IA de **Gestion RH**, une application de gestion des employés et des salaires à Madagascar. Je peux vous aider à utiliser l\'application !',
      en: '🤖 I am the AI assistant for **Gestion RH**, an employee and salary management application in Madagascar. I can help you use the application!',
      mg: '🤖 Izaho no mpanampy IA an\'ny **Gestion RH**, fampiharana fitantanana mpiasa sy karama eto Madagasikara. Afaka manampy anao amin\'ny fampiasana ny fampiharana aho!'
    },
    'ajouter un employé': {
      fr: '📝 **Pour ajouter un employé :**\n1. Allez dans la page "Employés"\n2. Cliquez sur le bouton vert "Nouvel employé"\n3. Remplissez le nom, le nombre de jours et le taux journalier\n4. Cliquez sur "Ajouter"\n\nLe salaire sera calculé automatiquement !',
      en: '📝 **To add an employee:**\n1. Go to the "Employees" page\n2. Click the green "New Employee" button\n3. Fill in the name, number of days and daily rate\n4. Click "Add"\n\nThe salary will be calculated automatically!',
      mg: '📝 **Hanampy mpiasa:**\n1. Mandehana any amin\'ny pejy "Mpiasa"\n2. Tsindrio ny bokotra maitso "Mpiasa vaovao"\n3. Fenoy ny anarana, isan\'ny andro ary taha isan\'andro\n4. Tsindrio "Ampio"\n\nHo kajiana ho azy ny karama!'
    },
    'calculer le salaire': {
      fr: '💰 **Calcul du salaire :**\n**Salaire = Nombre de jours × Taux journalier**\n\nExemple : 25 jours × 10 000 Ar = 250 000 Ar',
      en: '💰 **Salary calculation:**\n**Salary = Number of days × Daily rate**\n\nExample: 25 days × 10,000 Ar = 250,000 Ar',
      mg: '💰 **Fikajiana karama:**\n**Karama = Isan\'ny andro × Taha isan\'andro**\n\nOhatra: 25 andro × 10 000 Ar = 250 000 Ar'
    },
    'exporter en pdf': {
      fr: '📄 **Pour exporter en PDF :**\n1. Allez dans "Employés"\n2. Cliquez sur le bouton rouge "PDF"\n3. Le fichier sera téléchargé avec la liste et les statistiques',
      en: '📄 **To export to PDF:**\n1. Go to "Employees"\n2. Click the red "PDF" button\n3. The file will be downloaded with the list and statistics',
      mg: '📄 **Hanondrana amin\'ny PDF:**\n1. Mandehana any amin\'ny "Mpiasa"\n2. Tsindrio ny bokotra mena "PDF"\n3. Hisintona ny rakitra miaraka amin\'ny lisitra sy statistika'
    },
    'changer la langue': {
      fr: '🌍 **Pour changer la langue :**\n1. Allez dans "Paramètres" ⚙️\n2. Section "Langue & Région"\n3. Choisissez : 🇫🇷 Français, 🇬🇧 English ou 🇲🇬 Malagasy',
      en: '🌍 **To change the language:**\n1. Go to "Settings" ⚙️\n2. "Language & Region" section\n3. Choose: 🇫🇷 French, 🇬🇧 English or 🇲🇬 Malagasy',
      mg: '🌍 **Hanova ny fiteny:**\n1. Mandehana any amin\'ny "Fikirana" ⚙️\n2. Fizarana "Fiteny & Faritra"\n3. Mifidiana: 🇫🇷 Frantsay, 🇬🇧 Anglisy na 🇲🇬 Malagasy'
    },
    'statistique': {
      fr: '📊 **Statistiques disponibles :**\n• Salaire total, minimum et maximum\n• Graphiques de distribution\n• Effectif total\n\nAllez dans "Statistiques" pour les voir.',
      en: '📊 **Available statistics:**\n• Total, minimum and maximum salary\n• Distribution charts\n• Total headcount\n\nGo to "Statistics" to see them.',
      mg: '📊 **Statistika misy:**\n• Karama totaly, farany ambany ary farany ambony\n• Sary fizarana\n• Isan\'ny mpiasa\n\nMandehana any amin\'ny "Statistika" hijerena azy ireo.'
    },
    'theme': {
      fr: '🎨 **Pour changer le thème :**\n• Cliquez sur le bouton en bas de la barre latérale\n• Ou allez dans Paramètres > Apparence\n• Choisissez entre mode clair ☀️ et sombre 🌙',
      en: '🎨 **To change the theme:**\n• Click the button at the bottom of the sidebar\n• Or go to Settings > Appearance\n• Choose between light ☀️ and dark 🌙 mode',
      mg: '🎨 **Hanova ny loko:**\n• Tsindrio ny bokotra eo ambany amin\'ny bara lateral\n• Na mandehana any amin\'ny Fikirana > Fisehoana\n• Mifidiana loko mazava ☀️ na maizina 🌙'
    },
  };

  for (const [key, value] of Object.entries(responses)) {
    if (lowerQuestion.includes(key)) {
      return { success: true, answer: value[language] || value.fr };
    }
  }

  const defaultResponses = {
    fr: '🤖 Je peux vous aider avec :\n• 📝 Ajouter/modifier/supprimer un employé\n• 💰 Calculer les salaires\n• 📄 Exporter en PDF\n• 🌍 Changer la langue\n• 🎨 Changer le thème\n• 📊 Voir les statistiques\n\n💬 Posez-moi une question sur ces sujets !',
    en: '🤖 I can help you with:\n• 📝 Add/edit/delete an employee\n• 💰 Calculate salaries\n• 📄 Export to PDF\n• 🌍 Change the language\n• 🎨 Change the theme\n• 📊 View statistics\n\n💬 Ask me a question about these topics!',
    mg: '🤖 Afaka manampy anao amin\'ny:\n• 📝 Hanampy/hanova/hamafa mpiasa\n• 💰 Fikajiana karama\n• 📄 Hanondrana amin\'ny PDF\n• 🌍 Hanova fiteny\n• 🎨 Hanova loko\n• 📊 Hijery statistika\n\n💬 Mametraha fanontaniana momba ireo lohahevitra ireo!'
  };

  return {
    success: true,
    answer: defaultResponses[language] || defaultResponses.fr
  };
};

export const askAISmart = async (question, language = 'fr') => {
  if (AI_API_KEY && AI_API_KEY !== 'undefined' && AI_API_KEY.startsWith('sk-')) {
    try {
      return await askAI(question, language);
    } catch (e) {
      console.log('API failed, using simulated mode');
    }
  }
  return askAISimulated(question, language);
};