const express = require('express')
const Experience = require('../models/Experience')
const { protect } = require('../middleware/auth')

const router = express.Router()

// GET /api/experiences  (public)
router.get('/', async (req, res) => {
  try {
    const { type } = req.query
    const filter = type ? { type } : {}
    const experiences = await Experience.find(filter).sort({ order: 1, createdAt: -1 })
    res.json({ count: experiences.length, experiences })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// POST /api/experiences  🔒 Admin
router.post('/', protect, async (req, res) => {
  try {
    const experience = await Experience.create(req.body)
    res.status(201).json({ message: 'Expérience ajoutée !', experience })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de création', error: error.message })
  }
})

// PUT /api/experiences/:id  🔒 Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!experience) return res.status(404).json({ message: 'Expérience introuvable.' })
    res.json({ message: 'Expérience mise à jour !', experience })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de mise à jour', error: error.message })
  }
})

// DELETE /api/experiences/:id  🔒 Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id)
    if (!experience) return res.status(404).json({ message: 'Expérience introuvable.' })
    res.json({ message: 'Expérience supprimée.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

module.exports = router
