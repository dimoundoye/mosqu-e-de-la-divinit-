'use strict'

const { Horaire, Evenement } = require('../models')
const { NotFoundError } = require('../errors/AppError')

/** Horaires de prière, dans l'ordre d'affichage. */
async function listerHoraires() {
  return Horaire.findAll({ order: [['ordre', 'ASC']] })
}

async function modifierHoraire(id, donnees) {
  const horaire = await Horaire.findByPk(id)
  if (!horaire) throw new NotFoundError('Horaire introuvable')
  await horaire.update(donnees)
  return horaire
}

/** Événements ; le site ne reçoit que les actifs. */
async function listerEvenements({ tousStatuts = false } = {}) {
  const where = tousStatuts ? {} : { actif: true }
  return Evenement.findAll({ where, order: [['ordre', 'ASC'], ['createdAt', 'ASC']] })
}

async function evenementParId(id) {
  const evenement = await Evenement.findByPk(id)
  if (!evenement) throw new NotFoundError('Événement introuvable')
  return evenement
}

async function creerEvenement(donnees) {
  return Evenement.create(donnees)
}

async function modifierEvenement(id, donnees) {
  const evenement = await evenementParId(id)
  await evenement.update(donnees)
  return evenement
}

async function supprimerEvenement(id) {
  const evenement = await evenementParId(id)
  await evenement.destroy()
  return evenement
}

/** Contenu public : un seul appel pour les deux sections de l'accueil. */
async function pagePublique() {
  const [horaires, evenements] = await Promise.all([listerHoraires(), listerEvenements()])
  return { horaires, evenements }
}

module.exports = {
  listerHoraires,
  modifierHoraire,
  listerEvenements,
  creerEvenement,
  modifierEvenement,
  supprimerEvenement,
  pagePublique,
}
