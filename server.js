require("dotenv").config()
const authRoutes = require("./routes/authRoutes")
const express = require('express')
const {initializeDB} = require('./db/database')
const batteryRoutes = require('./routes/batteryRoutes')

const app = express()
app.use(express.json())

const startServer = async () => {
    try {
        await initializeDB()
        console.log('db ready')
        app.use("/api/auth", authRoutes);
        app.use('/api/battery', batteryRoutes)
        const port = 3000
        app.listen(port, () => {
            console.log(`Server running at http://localhost:${port}/`)
        })
    } catch (error){
        console.log('server start error', error)
        process.exit(1)
    }
}

startServer()