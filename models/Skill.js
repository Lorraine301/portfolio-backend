const mongoose = require('mongoose')

const skillSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: [true, 'La catégorie est obligatoire'],
      trim: true,
    },
    icon: {
      type: String,
      default: '💻',
    },
    color: {
      type: String,
      default: 'purple', // purple | teal | amber | pink | blue | coral
    },
    items: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Ajoutez au moins une compétence',
      },
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Skill', skillSchema)
