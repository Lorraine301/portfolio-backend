require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const connectDB = require('./config/db')

// ─── Connexion à MongoDB ───────────────────────
connectDB()

const app = express()

// ─── Middlewares globaux ───────────────────────
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'https://votre-portfolio.vercel.app', // Remplacer après déploiement
  ],
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── Routes ────────────────────────────────────
app.use('/api/auth',        require('./routes/auth'))
app.use('/api/projects',    require('./routes/projects'))
app.use('/api/experiences', require('./routes/experiences'))
app.use('/api/skills',      require('./routes/skills'))

// ─── Route de santé (health check) ────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: '✅ API en ligne',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  })
})

// ─── Gestion des routes inconnues ─────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.url} introuvable.` })
})

// ─── Gestion globale des erreurs ──────────────
app.use((err, req, res, next) => {
  console.error('💥 Erreur non gérée :', err)
  res.status(500).json({ message: 'Erreur interne du serveur.' })
})

// ─── Démarrage du serveur ──────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`)
  console.log(`📡 Environnement : ${process.env.NODE_ENV || 'development'}`)
})
