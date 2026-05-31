const express = require('express')
const jwt = require('jsonwebtoken')
const Admin = require('../models/Admin')
const { protect } = require('../middleware/auth')

const router = express.Router()

// Générer un JWT
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// ─────────────────────────────────────────────
// POST /api/auth/login
// Connexion admin
// ─────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis.' })
    }

    // Trouver l'admin
    const admin = await Admin.findOne({ email })
    if (!admin) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' })
    }

    // Vérifier le mot de passe
    const isMatch = await admin.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' })
    }

    res.json({
      message: 'Connexion réussie',
      token: generateToken(admin._id),
      admin: { id: admin._id, email: admin.email },
    })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// ─────────────────────────────────────────────
// POST /api/auth/setup
// Créer le premier compte admin (à désactiver après)
// Utiliser uniquement la première fois !
// ─────────────────────────────────────────────
router.post('/setup', async (req, res) => {
  try {
    const count = await Admin.countDocuments()
    if (count > 0) {
      return res.status(403).json({ message: 'Un admin existe déjà.' })
    }

    const { email, password } = req.body
    if (!email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Email valide et mot de passe (min 6 caractères) requis.' })
    }

    const admin = await Admin.create({ email, password })

    res.status(201).json({
      message: '✅ Compte admin créé avec succès !',
      token: generateToken(admin._id),
      admin: { id: admin._id, email: admin.email },
    })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// ─────────────────────────────────────────────
// GET /api/auth/me  (route protégée)
// Vérifier que le token est encore valide
// ─────────────────────────────────────────────
router.get('/me', protect, (req, res) => {
  res.json({ admin: req.admin })
})

module.exports = router
