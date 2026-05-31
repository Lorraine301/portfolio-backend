const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
      maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères'],
    },
    description: {
      type: String,
      required: [true, 'La description est obligatoire'],
      trim: true,
      maxlength: [500, 'La description ne peut pas dépasser 500 caractères'],
    },
    category: {
      type: String,
      required: [true, 'La catégorie est obligatoire'],
      enum: ['IA / ML', 'Big Data', 'Blockchain', 'Mobile', 'Web', 'Cybersécurité', 'DevOps', 'Autre'],
    },
    technologies: {
      type: [String],
      required: [true, 'Au moins une technologie est requise'],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Ajoutez au moins une technologie',
      },
    },
    imageUrl: {
      type: String,
      default: null,
    },
    imagePublicId: {
      // Pour supprimer l'image de Cloudinary
      type: String,
      default: null,
    },
    githubUrl: {
      type: String,
      trim: true,
      default: null,
    },
    liveUrl: {
      type: String,
      trim: true,
      default: null,
    },
    featured: {
      type: Boolean,
      default: false, // Projets mis en avant sur le hero
    },
    order: {
      type: Number,
      default: 0, // Pour contrôler l'ordre d'affichage
    },
  },
  {
    timestamps: true, // createdAt + updatedAt automatiques
  }
)

module.exports = mongoose.model('Project', projectSchema)
