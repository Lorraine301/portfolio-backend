/**
 * Script de seed - Peuple la base de données avec vos données initiales
 * Usage : node seed.js
 */

require('dotenv').config()
const mongoose = require('mongoose')
const Project   = require('./models/Project')
const Experience = require('./models/Experience')
const Skill     = require('./models/Skill')

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('✅ Connecté à MongoDB')

  // Vider les collections existantes
  await Promise.all([
    Project.deleteMany({}),
    Experience.deleteMany({}),
    Skill.deleteMany({}),
  ])
  console.log('🗑️  Collections vidées')

  // ── Projets ──────────────────────────────────
  await Project.insertMany([
    {
      title: "Plateforme d'analyse E-commerce Intelligente",
      description: "Scraping multi-agents avec analyse concurrentielle Shopify, recommandation stratégique et pipeline ML complet.",
      category: "IA / ML",
      technologies: ["LLMs", "KUBEFLOW", "Pipeline ML", "Docker", "CI/CD"],
      featured: true, order: 1,
    },
    {
      title: "Système de Recommandation en Temps Réel",
      description: "Traitement de 568 000 avis Amazon Food Reviews en streaming avec pipeline Big Data complet.",
      category: "Big Data",
      technologies: ["Kafka", "Spark", "Airflow", "PostgreSQL", "FastAPI", "Nginx"],
      featured: true, order: 2,
    },
    {
      title: "Application Décentralisée Immobilière",
      description: "Microservices blockchain avec services intelligents à valeur ajoutée pour la gestion immobilière.",
      category: "Blockchain",
      technologies: ["Ethereum", "Solidity", "JEE", "Spring", "IA/ML"],
      featured: true, order: 3,
    },
    {
      title: "CampusEvents AI",
      description: "Application mobile de gestion d'événements universitaires avec raisonnement IA intégré.",
      category: "Mobile",
      technologies: ["React Native", "SQLite", "Groq API", "LLM"],
      order: 4,
    },
    {
      title: "Plateforme de Gestion Oracle",
      description: "Prompt Engineering avec RAG pour l'optimisation de requêtes, audit sécurité et chatbot conversationnel.",
      category: "IA / ML",
      technologies: ["Prompt Engineering", "RAG", "Oracle", "IA"],
      order: 5,
    },
    {
      title: "Sécurité des Applications Web (OWASP BWA)",
      description: "Exploitation et correction de vulnérabilités — SQLi, XSS, CSRF, IDOR, Brute Force.",
      category: "Cybersécurité",
      technologies: ["OWASP", "SQLi", "XSS", "CSRF", "Pentest"],
      order: 6,
    },
  ])
  console.log('✅ Projets insérés')

  // ── Expériences ───────────────────────────────
  await Experience.insertMany([
    {
      type: 'professional',
      title: 'Développeuse Web React/Firebase — Stagiaire PFA',
      organization: 'Entreprise SAW Automation',
      location: 'Casablanca',
      startDate: 'Juillet 2025',
      endDate: 'Août 2025',
      description: "Développement de la plateforme de gestion événementielle — conception des fonctionnalités, la réservation, le paiement et l'intégration frontend.",
      order: 1,
    },
    {
      type: 'education',
      title: 'Étudiante Ingénieure en Informatique',
      organization: 'FST Tanger',
      location: 'Tanger',
      startDate: '2022',
      endDate: 'Présent',
      description: 'Cycle Ingénieur — Filière Logiciels et Systèmes Intelligents.',
      order: 2,
    },
    {
      type: 'association',
      title: 'Bénévole Enseignante de Français',
      organization: "Centre Notre Dame d'Assomption",
      location: 'Tanger',
      startDate: 'Octobre 2025',
      endDate: 'Présent',
      description: "Enseignement du français à des personnes en situation de vulnérabilité.",
      order: 3,
    },
    {
      type: 'education',
      title: 'Diplôme DEUST',
      organization: 'FST Tanger',
      location: 'Tanger',
      startDate: 'Mars 2024',
      endDate: 'Mars 2024',
      description: 'Filière Mathématiques-Informatique-Physique.',
      order: 4,
    },
  ])
  console.log('✅ Expériences insérées')

  // ── Compétences ───────────────────────────────
  await Skill.insertMany([
    { category: 'Langages & Web', icon: '💻', color: 'purple', items: ['Java', 'C/C++/C#', 'Python', 'TypeScript', 'Node.js', 'React', 'FastAPI', 'Symfony/PHP', 'SQL'], order: 1 },
    { category: 'IA / ML & Big Data', icon: '🤖', color: 'teal', items: ['LLMs', 'RAG', 'KUBEFLOW', 'Pandas', 'NumPy', 'Spark', 'Kafka', 'Airflow', 'HBase', 'Hive', 'PySpark'], order: 2 },
    { category: 'Bases de données', icon: '🗄️', color: 'amber', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Cassandra', 'Neo4j', 'SQLite', 'Redis', 'Oracle'], order: 3 },
    { category: 'Mobile & Blockchain', icon: '📱', color: 'pink', items: ['React Native', 'Android', 'Ethereum', 'Solidity', 'Hardhat', 'Web3.js', 'MetaMask'], order: 4 },
    { category: 'Cybersécurité', icon: '🔒', color: 'blue', items: ['SQLi', 'NoSQLi', 'XSS', 'CSRF', 'IDOR', 'Brute Force', 'OWASP BWA'], order: 5 },
    { category: 'DevOps & Outils', icon: '⚙️', color: 'coral', items: ['Docker', 'Kubernetes', 'CI/CD', 'Git/GitHub', 'Terraform', 'Nginx', 'Scrum', 'Jira', 'Trello'], order: 6 },
  ])
  console.log('✅ Compétences insérées')

  console.log('\n🎉 Base de données peuplée avec succès !')
  process.exit(0)
}

seed().catch((err) => {
  console.error('💥 Erreur seed :', err)
  process.exit(1)
})
