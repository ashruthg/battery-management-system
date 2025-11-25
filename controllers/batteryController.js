const {getDb} = require('../db/database')

//1. POST /api/battery/data
const storeData = async (request, response) => {
    try{
        const db = getDb()
        const {battery_id, current, voltage, temperature} = request.body
        if (!battery_id) {
            response.status(400)
            response.send({error: 'battery_id is required'})
            return
        }

        const date = new Date()
        const utc_date = date.toISOString()
        const addBatteryDataQuery = `
            INSERT INTO battery_data(battery_id, time, current, voltage, temperature)
            VALUES(?, ?, ?, ?, ?)
        `
        await db.run(addBatteryDataQuery, [battery_id, utc_date, current, voltage, temperature])
        response.status(201)
        response.send({message: 'Battery Data added successfully', time: utc_date})
    } catch (error){
        console.log('Error adding Battery details:', error)
        response.status(500)
        response.send({error: 'Internal Server Error'})
    }
}

//Get Batteries Data
const getBatteriesData = async (request, response) => {
  try{
    const db = getDb()
    const getBatteriesQuery = `SELECT * FROM battery_data`
    const batteriesData = await db.all(getBatteriesQuery)
    response.status(200)
    response.send(batteriesData)
  } catch (error) {
    response.status(500)
    response.send({error: 'Internal Server Error'})
  }
}

//Get Battery Data
//2. GET /api/battery/:id
const getBatteryData = async (request, response) => {
    try {
        const db = getDb()
        const {id} = request.params
        const getBatteryDataQuery = `SELECT * FROM battery_data WHERE battery_id=? ORDER BY time`
        const batteryData = await db.all(getBatteryDataQuery, [id])
        response.status(200)
        response.send(batteryData)
    } catch (error) {
        response.status(500)
        response.send({error: 'Internal Server Error'})
    }
}

//Get Battery Parameter
//3. GET /api/battery/:id/:field
const getBatteryField = async(request, response) => {
    try{
        const db = getDb()
        const {id, field} = request.params
        const allowedBatteryParameters = ['temperature', 'current', 'voltage']
        const isAllowed = allowedBatteryParameters.includes(field)
        if (!isAllowed){
            response.status(400)
            response.send({error: 'Invalid Battery Field'})
            return
        }
        const getBatteryFieldDetailsQuery = `SELECT battery_id, ${field} FROM battery_data WHERE battery_id = ? ORDER BY time`;
        const batteryParameterDetails = await db.all(getBatteryFieldDetailsQuery, [id])
        response.status(200)
        response.send(batteryParameterDetails)
    }
    catch (error){
        response.status(500)
        response.send('Internal Server Error')
    }
}

//GET Battery Fields With in specified time range
//4. GET /api/battery/:id/:field?start=&end=
function containsDate(str) {
  return /\d{4}[-/]\d{2}[-/]\d{2}/.test(str) || /\d{1,2}[-/]\d{1,2}[-/]\d{4}/.test(str)
}

function containsTime(str) {
  return /\d{1,2}:\d{2}/.test(str);
}

function isPureTime(str) {
  return containsTime(str) && !containsDate(str)
}

const getBatteryFieldRange = async (req, res) => {
  try {
    const db = getDB();
    const { id, field } = req.params
    const { start, end } = req.query

    const allowed = ["current", "voltage", "temperature"]
    if (!allowed.includes(field))
      return res.status(400).send({ error: "Invalid field" })

    if (!start || !end)
      return res.status(400).send({ error: "start & end required" })

    // Reject pure time
    if (isPureTime(start) || isPureTime(end))
      return res.status(400).send({ error: "Include a date. Example: 2024-01-01 12:00" })

    // Convert to ISO automatically
    const startISO = new Date(start).toISOString()
    const endISO = new Date(end).toISOString()

    if (!startISO || !endISO || isNaN(Date.parse(startISO)) || isNaN(Date.parse(endISO)))
      return res.status(400).send({ error: "Invalid date/time format" })

    const query = `
      SELECT time, ${field}
      FROM battery_data
      WHERE battery_id = ?
      AND time BETWEEN ? AND ?
      ORDER BY time
    `

    const result = await db.all(query, [id, startISO, endISO])
    res.send(result)

  } catch (err) {
    console.error(err)
    res.status(500).send({ error: "Internal Server Error" })
  }
}

module.exports = {storeData, getBatteriesData, getBatteryData, getBatteryField, getBatteryFieldRange}