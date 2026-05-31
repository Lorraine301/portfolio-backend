const express = require('express')
const Project = require('../models/Project')
const { protect } = require('../middleware/auth')
const { upload, cloudinary } = require('../config/cloudinary')

const router = express.Router()

// ─────────────────────────────────────────────
// GET /api/projects
// Lister tous les projets (public)
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query
    const filter = {}

    if (category) filter.category = category
    if (featured === 'true') filter.featured = true

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 })
    res.json({ count: projects.length, projects })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// ─────────────────────────────────────────────
// GET /api/projects/:id
// Détail d'un projet (public)
// ─────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Projet introuvable.' })
    res.json(project)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

// ─────────────────────────────────────────────
// POST /api/projects  🔒 Admin
// Créer un nouveau projet (avec ou sans image)
// ─────────────────────────────────────────────
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, technologies, githubUrl, liveUrl, featured, order } = req.body

    // Technologies envoyées en JSON string depuis le frontend
    const techArray = typeof technologies === 'string'
      ? JSON.parse(technologies)
      : technologies

    const projectData = {
      title,
      description,
      category,
      technologies: techArray,
      githubUrl: githubUrl || null,
      liveUrl: liveUrl || null,
      featured: featured === 'true' || featured === true,
      order: order ? Number(order) : 0,
    }

    // Si une image a été uploadée
    if (req.file) {
      projectData.imageUrl = req.file.path
      projectData.imagePublicId = req.file.filename
    }

    const project = await Project.create(projectData)
    res.status(201).json({ message: 'Projet créé avec succès !', project })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de création', error: error.message })
  }
})

// ─────────────────────────────────────────────
// PUT /api/projects/:id  🔒 Admin
// Modifier un projet
// ─────────────────────────────────────────────
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Projet introuvable.' })

    const { title, description, category, technologies, githubUrl, liveUrl, featured, order } = req.body

    const techArray = typeof technologies === 'string'
      ? JSON.parse(technologies)
      : technologies

    const updateData = {
      title:        title        ?? project.title,
      description:  description  ?? project.description,
      category:     category     ?? project.category,
      technologies: techArray    ?? project.technologies,
      githubUrl:    githubUrl    !== undefined ? (githubUrl || null) : project.githubUrl,
      liveUrl:      liveUrl      !== undefined ? (liveUrl || null)   : project.liveUrl,
      featured:     featured !== undefined ? (featured === 'true' || featured === true) : project.featured,
      order:        order !== undefined ? Number(order) : project.order,
    }

    // Nouvelle image uploadée → supprimer l'ancienne de Cloudinary
    if (req.file) {
      if (project.imagePublicId) {
        await cloudinary.uploader.destroy(project.imagePublicId)
      }
      updateData.imageUrl      = req.file.path
      updateData.imagePublicId = req.file.filename
    }

    const updated = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
    res.json({ message: 'Projet mis à jour !', project: updated })
  } catch (error) {
    res.status(400).json({ message: 'Erreur de mise à jour', error: error.message })
  }
})

// ─────────────────────────────────────────────
// DELETE /api/projects/:id  🔒 Admin
// Supprimer un projet (+ son image Cloudinary)
// ─────────────────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Projet introuvable.' })

    // Supprimer l'image de Cloudinary si elle existe
    if (project.imagePublicId) {
      await cloudinary.uploader.destroy(project.imagePublicId)
    }

    await project.deleteOne()
    res.json({ message: 'Projet supprimé avec succès.' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
})

module.exports = router
