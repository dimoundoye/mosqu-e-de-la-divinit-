'use strict'

const asyncHandler = require('../../middlewares/asyncHandler')
const service = require('../../services/vieMosquee.service')
const auditService = require('../../services/audit.service')
const { ok, created } = require('../../utils/response')

function tracer(req, action, ressource, ressourceId, details) {
  return auditService.tracer({ utilisateur: req.user, action, ressource, ressourceId, details, ip: req.ip })
}

const listerHoraires = asyncHandler(async (req, res) => {
  return ok(res, await service.listerHoraires(), 'Horaires récupérés')
})

const modifierHoraire = asyncHandler(async (req, res) => {
  const horaire = await service.modifierHoraire(req.params.id, req.body)
  await tracer(req, 'modification_horaire', 'horaire', horaire.id, { cle: horaire.cle, heure: horaire.heure })
  return ok(res, horaire, 'Horaire modifié')
})

const listerEvenements = asyncHandler(async (req, res) => {
  return ok(res, await service.listerEvenements({ tousStatuts: true }), 'Événements récupérés')
})

const creerEvenement = asyncHandler(async (req, res) => {
  const evenement = await service.creerEvenement(req.body)
  await tracer(req, 'creation_evenement', 'evenement', evenement.id, { titre: evenement.titre })
  return created(res, evenement, 'Événement créé')
})

const modifierEvenement = asyncHandler(async (req, res) => {
  const evenement = await service.modifierEvenement(req.params.id, req.body)
  await tracer(req, 'modification_evenement', 'evenement', evenement.id, { champs: Object.keys(req.body) })
  return ok(res, evenement, 'Événement modifié')
})

const supprimerEvenement = asyncHandler(async (req, res) => {
  const evenement = await service.supprimerEvenement(req.params.id)
  await tracer(req, 'suppression_evenement', 'evenement', evenement.id, { titre: evenement.titre })
  return ok(res, null, 'Événement supprimé')
})

module.exports = {
  listerHoraires,
  modifierHoraire,
  listerEvenements,
  creerEvenement,
  modifierEvenement,
  supprimerEvenement,
}
