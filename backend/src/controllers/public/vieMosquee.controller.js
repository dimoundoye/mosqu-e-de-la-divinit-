'use strict'

const asyncHandler = require('../../middlewares/asyncHandler')
const service = require('../../services/vieMosquee.service')
const { ok } = require('../../utils/response')

/** Horaires de prière et calendrier des événements de l'accueil du site. */
const page = asyncHandler(async (req, res) => {
  return ok(res, await service.pagePublique(), 'Vie de la mosquée récupérée')
})

module.exports = { page }
