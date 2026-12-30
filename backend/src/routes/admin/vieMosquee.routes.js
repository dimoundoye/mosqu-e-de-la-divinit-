'use strict'

const express = require('express')
const ctrl = require('../../controllers/admin/vieMosquee.controller')
const validate = require('../../middlewares/validate.middleware')
const { auth, checkActiveUser, requirePermission } = require('../../middlewares/auth.middleware')
const { limiteAdmin, limiteMutation, limiteUtilisateur } = require('../../middlewares/rateLimit.middleware')
const schemas = require('../../validations/vieMosquee.validation')

/**
 * Horaires de prière et événements, gérés depuis le dashboard.
 * Chaîne commune : auth -> compte actif -> quotas, puis permission fine.
 */
const router = express.Router()

router.use(auth, checkActiveUser, limiteUtilisateur, limiteAdmin)

// ---- Horaires (liste fixe : modification seulement) ----
router.get('/horaires', requirePermission('contenu.lire'), ctrl.listerHoraires)
router.patch(
  '/horaires/:id',
  requirePermission('contenu.ecrire'),
  limiteMutation,
  validate(schemas.modifierHoraire),
  ctrl.modifierHoraire
)

// ---- Événements ----
router.get('/evenements', requirePermission('contenu.lire'), ctrl.listerEvenements)
router.post('/evenements', requirePermission('contenu.ecrire'), limiteMutation, validate(schemas.creerEvenement), ctrl.creerEvenement)
router.patch(
  '/evenements/:id',
  requirePermission('contenu.ecrire'),
  limiteMutation,
  validate(schemas.modifierEvenement),
  ctrl.modifierEvenement
)
router.delete('/evenements/:id', requirePermission('contenu.ecrire'), limiteMutation, ctrl.supprimerEvenement)

module.exports = router
