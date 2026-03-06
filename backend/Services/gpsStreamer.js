const pool = require("../db/DB");

async function getLastCursor() {
  const { rows } = await pool.query(
    "SELECT last_id FROM system_cursor WHERE name='vehicle_history'"
  );
  return rows[0].last_id || 0;
}

async function updateCursor(id) {
  await pool.query(
    "UPDATE system_cursor SET last_id=$1 WHERE name='vehicle_history'",
    [id]
  );
}

async function startGPSStream(io) {

  let lastId = await getLastCursor();
  console.log("Starting stream from:", lastId);

  setInterval(async () => {
    try {
      const { rows } = await pool.query(
        `SELECT *
         FROM vehicle_history
         WHERE id > $1
         ORDER BY id ASC
         LIMIT 200`,
        [lastId]
      );

      if (!rows.length) return;

      for (const row of rows) {

        io.emit("vehicle_live", row);

        lastId = row.id;
      }

      await updateCursor(lastId);

    } catch (err) {
      console.error("Streamer error:", err.message);
    }
  }, 800);

}

module.exports = startGPSStream;