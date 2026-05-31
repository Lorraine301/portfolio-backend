const express = require('express')
const Skill = require('../models/Skill')
const { protect } = require('../middleware/auth')

const router = express.Router()

// GET /api/skills  (public)
router.get('/', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1 })
    res.json({ count: skills.length, skills })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// POST /api/skills  🔒 Admin
router.post('/', protect, async (req, res) => {
  try {
    const { category, icon, color, items, order } = req.body
    const itemsArray = typeof items === 'string' ? JSON.parse(items) : items
    const skill = await Skill.create({ category, icon, color, items: itemsArray, order })
    res.status(201).json({ message: 'Catégorie ajoutée !', skill })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de création', error: error.message })
  }
})

// PUT /api/skills/:id  🔒 Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const body = { ...req.body }
    if (typeof body.items === 'string') body.items = JSON.parse(body.items)
    const skill = await Skill.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true })
    if (!skill) return res.status(404).json({ message: 'Catégorie introuvable.' })
    res.json({ message: 'Compétences mises à jour !', skill })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de mise à jour', error: error.message })
  }
})

// DELETE /api/skills/:id  🔒 Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id)
    if (!skill) return res.status(404).json({ message: 'Catégorie introuvable.' })
    res.json({ message: 'Catégorie supprimée.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

module.exports = router
