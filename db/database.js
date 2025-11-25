const path =  require('path')
const sqlite3 = require('sqlite3')
const {open} = require('sqlite')

let db = null

const initializeDB = async () => {
    const dbPath = path.join(__dirname, '../battery.db')
    console.log('db path: ',dbPath)
    db = await open({
        filename: dbPath,
        driver: sqlite3.Database
    })

    //create table
    await db.run(`
        CREATE TABLE IF NOT EXISTS battery_data(
            battery_id TEXT NOT NULL,
            time TEXT NOT NULL,
            current REAL,
            voltage REAL,
            temperature REAL,
            PRIMARY KEY (battery_id, time)
        );
    `)
    //Create index
    await db.run(`
        CREATE INDEX IF NOT EXISTS idx_battery_time ON battery_data (battery_id, time);
    `)

    console.log('SQLite DB initialized.')
    return db
}

module.exports = {initializeDB, getDb: () => db}