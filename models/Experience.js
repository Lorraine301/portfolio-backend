const mongoose = require('mongoose')

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['professional', 'education', 'association'],
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    organization: {
      type: String,
      required: [true, 'L\'organisation est obligatoire'],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: null,
    },
    startDate: {
      type: String,
      required: [true, 'La date de début est obligatoire'],
    },
    endDate: {
      type: String,
      default: 'Présent',
    },
    description: {
      type: String,
      trim: true,
      default: null,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Experience', experienceSchema)
