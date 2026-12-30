'use strict'

const Joi = require('joi')

/**
 * Validation des horaires de prière et des événements.
 * Rappel : `stripUnknown` supprime tout champ non déclaré ici.
 */
const image = Joi.string().trim().max(500).allow('', null).messages({
  'string.max': 'Chemin d\'image trop long (500 caractères maximum)',
})

const modifierHoraire = Joi.object({
  nom: Joi.string().trim().min(2).max(80),
  nomArabe: Joi.string().trim().max(80).allow('', null),
  heure: Joi.string().trim().min(1).max(80).messages({
    'string.empty': 'L\'heure est obligatoire',
  }),
}).min(1).messages({ 'object.min': 'Aucune modification fournie' })

const evenementBase = {
  titre: Joi.string().trim().min(2).max(160),
  periode: Joi.string().trim().max(160).allow('', null),
  description: Joi.string().trim().max(2000).allow('', null),
  image,
  cadrage: Joi.string().trim().max(40).allow('', null),
  ordre: Joi.number().integer().min(0),
  actif: Joi.boolean(),
}

const creerEvenement = Joi.object({
  ...evenementBase,
  titre: evenementBase.titre.required().messages({ 'any.required': 'Le titre est obligatoire' }),
})

const modifierEvenement = Joi.object(evenementBase).min(1).messages({
  'object.min': 'Aucune modification fournie',
})

module.exports = { modifierHoraire, creerEvenement, modifierEvenement }
