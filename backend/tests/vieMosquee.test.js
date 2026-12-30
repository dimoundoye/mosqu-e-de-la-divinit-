'use strict'

const request = require('supertest')
const app = require('../src/app')
const { Horaire } = require('../src/models')
const { reinitialiserBase, fermerBase, creerUtilisateur } = require('./aide')
const { prefixeApi } = require('../src/config/security')

const AUTH = `${prefixeApi}/admin/auth`
const ADMIN = `${prefixeApi}/admin/vie-mosquee`
const PUBLIC = `${prefixeApi}/vie-mosquee`

async function jetonDe(email, motDePasse = 'MotDePasseTest123') {
  const reponse = await request(app).post(`${AUTH}/connexion`).send({ email, motDePasse })
  return reponse.body.data.accessToken
}

describe('Horaires de prière et événements', () => {
  let jeton

  beforeAll(async () => {
    await reinitialiserBase()
    await creerUtilisateur({ email: 'admin@mdld.sn' })
    jeton = await jetonDe('admin@mdld.sn')
    await Horaire.create({ cle: 'fajr', nom: 'Fajr', nomArabe: 'الفجر', heure: '05:45', ordre: 1 })
  })
  afterAll(fermerBase)

  test('le public lit horaires et événements actifs, sans compte', async () => {
    const reponse = await request(app).get(PUBLIC)
    expect(reponse.status).toBe(200)
    expect(reponse.body.data.horaires).toHaveLength(1)
    expect(Array.isArray(reponse.body.data.evenements)).toBe(true)
  })

  test('un administrateur modifie une heure de prière', async () => {
    const [fajr] = (await request(app).get(`${ADMIN}/horaires`).set('Authorization', `Bearer ${jeton}`)).body.data
    const reponse = await request(app)
      .patch(`${ADMIN}/horaires/${fajr.id}`)
      .set('Authorization', `Bearer ${jeton}`)
      .send({ heure: '05:50' })
    expect(reponse.status).toBe(200)
    expect(reponse.body.data.heure).toBe('05:50')
  })

  test('cycle complet d\'un événement ; masqué, il disparaît du site', async () => {
    const creation = await request(app)
      .post(`${ADMIN}/evenements`)
      .set('Authorization', `Bearer ${jeton}`)
      .send({ titre: 'Nuit de prière', periode: 'Chaque année', ordre: 1 })
    expect(creation.status).toBe(201)
    const id = creation.body.data.id

    let publique = await request(app).get(PUBLIC)
    expect(publique.body.data.evenements.map((e) => e.id)).toContain(id)

    await request(app).patch(`${ADMIN}/evenements/${id}`).set('Authorization', `Bearer ${jeton}`).send({ actif: false })
    publique = await request(app).get(PUBLIC)
    expect(publique.body.data.evenements.map((e) => e.id)).not.toContain(id)

    const suppression = await request(app).delete(`${ADMIN}/evenements/${id}`).set('Authorization', `Bearer ${jeton}`)
    expect(suppression.status).toBe(200)
  })

  test('un titre manquant est refusé', async () => {
    const reponse = await request(app)
      .post(`${ADMIN}/evenements`)
      .set('Authorization', `Bearer ${jeton}`)
      .send({ periode: 'Sans titre' })
    expect(reponse.status).toBe(422)
  })

  test('sans contenu.ecrire, la modification est refusée', async () => {
    await creerUtilisateur({ email: 'lecteur@mdld.sn', role: 'gestionnaire', permissions: ['contenu.lire'] })
    const jetonLecteur = await jetonDe('lecteur@mdld.sn')
    const lecture = await request(app).get(`${ADMIN}/evenements`).set('Authorization', `Bearer ${jetonLecteur}`)
    expect(lecture.status).toBe(200)
    const ecriture = await request(app)
      .post(`${ADMIN}/evenements`)
      .set('Authorization', `Bearer ${jetonLecteur}`)
      .send({ titre: 'Interdit' })
    expect(ecriture.status).toBe(403)
  })
})
