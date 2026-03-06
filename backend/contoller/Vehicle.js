const pool = require("../db/DB");

async function getAllVehicles(req, res) {
  try {
    const result = await pool.query(`
      SELECT imei, latitude, longitude, speed, last_update
      FROM vehicles
      ORDER BY last_update DESC
    `);
    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch vehicles" });
  }
}

async function getVehicleHistory(req, res) {
  try {
    const { imei } = req.params;

    const result = await pool.query(`
      SELECT latitude, longitude, speed, timestamp
      FROM vehicle_history
      WHERE imei = $1
      ORDER BY timestamp ASC
      LIMIT 500
    `, [imei]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "No history found" });

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
}

module.exports = {
  getAllVehicles,
  getVehicleHistory
};