'use strict'

const crypto = require('crypto')

/**
 * Horaires de prière et calendrier des événements.
 *
 * Jusqu'ici écrits en dur dans les sections « Prier » et « Événements » du
 * site : changer une heure demandait un redéploiement. Les tables sont
 * remplies avec le contenu exact du site au moment de la bascule, pour que
 * la page reste identique tant que personne n'a rien modifié.
 *
 * Le contenu est posé dans la migration et non dans un seeder : les
 * seeders ne sont pas historisés ici, les relancer dupliquerait tout.
 */
const HORAIRES = [
  { cle: 'fajr', nom: 'Fajr', nomArabe: 'الفجر', heure: '05:45', ordre: 1 },
  { cle: 'dhuhr', nom: 'Dhuhr', nomArabe: 'الظهر', heure: '13:15', ordre: 2 },
  { cle: 'asr', nom: 'Asr', nomArabe: 'العصر', heure: '16:40', ordre: 3 },
  { cle: 'maghrib', nom: 'Maghrib', nomArabe: 'المغرب', heure: '19:30', ordre: 4 },
  { cle: 'isha', nom: 'Isha', nomArabe: 'العشاء', heure: '20:45', ordre: 5 },
  { cle: 'jumaah', nom: 'Jumaah', nomArabe: 'الجُمُعَة', heure: 'Chaque vendredi à 14h00', ordre: 6 },
]

const EVENEMENTS = [
  {
    cle: 'mars',
    titre: 'Commémoration de Mars',
    periode: 'Dernier samedi de mars',
    description:
      'Commémoration de la descente spirituelle de Sangabi — Khalife de Dieu sur Terre. Un rassemblement annuel de recueillement, de mémoire et de fraternité.',
  },
  {
    cle: 'juin',
    titre: 'Commémoration de Juin',
    periode: 'Dernier samedi de juin',
    description:
      'Commémoration de la descente spirituelle de la Mosquée de la Divinité — la nuit fondatrice du 28 au 29 juin 1973. Le moment le plus solennel du calendrier Naby Allah.',
  },
  {
    cle: 'laylatul-qadr',
    titre: 'Laylatul Qadr',
    periode: 'Nuit sacrée · Ramadan',
    description: 'Nuit du Destin · la nuit la plus sacrée du Ramadan · à partir de 23h00',
    cadrage: '50% 30%',
  },
  {
    cle: 'maouloud',
    titre: 'Maouloud',
    periode: 'Nuit de célébration',
    description: 'Naissance du Prophète Muhammad ﷺ · à partir de 23h00',
    cadrage: '60% 50%',
  },
  {
    cle: 'octobre',
    titre: '1er Octobre',
    periode: 'Commémoration annuelle',
    description: 'Commémoration de l’inauguration de la Mosquée · 1997',
    cadrage: '65% 50%',
  },
  {
    cle: 'decembre',
    titre: 'Journées de Décembre',
    periode: 'Journées de prières · Décembre',
    description: 'Dernier ou avant-dernier vendredi de décembre · après le Jumaah',
  },
]

module.exports = {
  async up(queryInterface, Sequelize) {
    const { UUID, UUIDV4, STRING, TEXT, INTEGER, BOOLEAN, DATE } = Sequelize
    const horodatage = {
      createdAt: { type: DATE, allowNull: false },
      updatedAt: { type: DATE, allowNull: false },
    }

    await queryInterface.createTable('horaires', {
      id: { type: UUID, defaultValue: UUIDV4, primaryKey: true },
      cle: { type: STRING(40), allowNull: false, unique: true },
      nom: { type: STRING(80), allowNull: false },
      nomArabe: { type: STRING(80) },
      heure: { type: STRING(80), allowNull: false },
      ordre: { type: INTEGER, allowNull: false, defaultValue: 0 },
      ...horodatage,
    })

    await queryInterface.createTable('evenements', {
      id: { type: UUID, defaultValue: UUIDV4, primaryKey: true },
      cle: { type: STRING(40) },
      titre: { type: STRING(160), allowNull: false },
      periode: { type: STRING(160) },
      description: { type: TEXT },
      image: { type: STRING(500) },
      cadrage: { type: STRING(40) },
      ordre: { type: INTEGER, allowNull: false, defaultValue: 0 },
      actif: { type: BOOLEAN, allowNull: false, defaultValue: true },
      ...horodatage,
    })
    await queryInterface.addIndex('evenements', ['actif'])
    await queryInterface.addIndex('evenements', ['ordre'])

    const maintenant = new Date()
    await queryInterface.bulkInsert(
      'horaires',
      HORAIRES.map((h) => ({ id: crypto.randomUUID(), ...h, createdAt: maintenant, updatedAt: maintenant }))
    )
    await queryInterface.bulkInsert(
      'evenements',
      EVENEMENTS.map((e, i) => ({
        id: crypto.randomUUID(),
        cle: e.cle,
        titre: e.titre,
        periode: e.periode,
        description: e.description,
        image: null,
        cadrage: e.cadrage || null,
        ordre: i + 1,
        actif: true,
        createdAt: maintenant,
        updatedAt: maintenant,
      }))
    )
  },

  async down(queryInterface) {
    await queryInterface.dropTable('evenements')
    await queryInterface.dropTable('horaires')
  },
}
