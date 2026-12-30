'use strict'

const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

/**
 * Événements du « calendrier vivant » de la page d'accueil.
 *
 * `periode` est le repère affiché sous le titre (« Dernier samedi de
 * mars », « Nuit sacrée · Ramadan ») : ces fêtes suivent le calendrier
 * lunaire ou une règle, pas une date fixe.
 *
 * Visuel : `image` (téléversé depuis le dashboard) ou, à défaut, la photo
 * livrée avec le site désignée par `cle` — c'est le cas des événements
 * repris du site d'origine.
 */
const Evenement = sequelize.define(
  'Evenement',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    cle: { type: DataTypes.STRING(40), allowNull: true },
    titre: { type: DataTypes.STRING(160), allowNull: false },
    periode: { type: DataTypes.STRING(160), allowNull: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    image: { type: DataTypes.STRING(500), allowNull: true },
    /** Cadrage CSS de la photo (object-position), ex. « 50% 30% ». */
    cadrage: { type: DataTypes.STRING(40), allowNull: true },
    ordre: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    actif: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  { tableName: 'evenements', indexes: [{ fields: ['actif'] }, { fields: ['ordre'] }] }
)

module.exports = Evenement
