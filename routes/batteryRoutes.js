const express = require('express')
const router = express.Router()
const {
    storeData,
    getBatteriesData,
    getBatteryData,
    getBatteryField,
    getBatteryFieldRange
} = require('../controllers/batteryController')
const {authenticateToken} = require('../middleware/auth.js')

//POST /api/battery/data
// Add data to table
router.post('/data', authenticateToken, storeData)

//Get all the batteries details
router.get('/', authenticateToken, getBatteriesData)

//GET /api/battery/:id
//Get battery details
router.get('/:id', authenticateToken, getBatteryData)

//Get /api/battery/:field
//Get Battery parameter (voltage, current) Details
router.get('/:id/:field', authenticateToken, getBatteryField)

//Get /api/battery/:id/:field/range
//Get Battery Parameter details of specified time range
router.get('/:id/:field/range', authenticateToken, getBatteryFieldRange)

module.exports = router
