'use strict'

const express = require('express')
const ctrl = require('../../controllers/public/vieMosquee.controller')

/** Route ouverte : horaires de prière et événements (lecture seule). */
const router = express.Router()

router.get('/', ctrl.page)

module.exports = router
