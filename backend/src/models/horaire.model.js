'use strict'

const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/db')

/**
 * Horaires de prière affichés dans la section « Prier » du site :
 * les cinq prières quotidiennes et le Jumaah.
 *
 * La liste est fixe (une ligne par `cle`) : le dashboard ne modifie que
 * l'heure et le nom, il n'ajoute ni ne supprime de prière. Les photos
 * restent livrées avec le site, retrouvées par `cle`.
 *
 * `heure` est un texte libre : « 05:45 » pour une prière quotidienne,
 * « Chaque vendredi à 14h00 » pour le Jumaah.
 */
const Horaire = sequelize.define(
  'Horaire',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    cle: { type: DataTypes.STRING(40), allowNull: false, unique: true },
    nom: { type: DataTypes.STRING(80), allowNull: false },
    nomArabe: { type: DataTypes.STRING(80), allowNull: true },
    heure: { type: DataTypes.STRING(80), allowNull: false },
    ordre: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  },
  { tableName: 'horaires', indexes: [{ unique: true, fields: ['cle'] }] }
)

module.exports = Horaire
