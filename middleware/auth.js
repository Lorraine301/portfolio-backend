const jwt = require('jsonwebtoken')
const Admin = require('../models/Admin')

const protect = async (req, res, next) => {
  try {
    // Récupérer le token depuis le header Authorization
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Non autorisé. Token manquant.' })
    }

    const token = authHeader.split(' ')[1]

    // Vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Vérifier que l'admin existe toujours
    const admin = await Admin.findById(decoded.id).select('-password')
    if (!admin) {
      return res.status(401).json({ message: 'Admin introuvable.' })
    }

    req.admin = admin
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token invalide ou expiré.' })
  }
}

module.exports = { protect }
