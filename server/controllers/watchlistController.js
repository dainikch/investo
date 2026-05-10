const sql = require("mssql");

exports.addToWatchlist = async (req, res) => {
  const { userId, symbol } = req.body;
    console.log("🔍 Watchlist Add Request:", userId, symbol);
    
  try {
    const pool = await sql.connect();
    await pool.request()
      .input("userId", sql.Int, userId)
      .input("symbol", sql.NVarChar, symbol)
      .query("INSERT INTO watchlist (userId, symbol) VALUES (@userId, @symbol)");
    res.status(201).json({ msg: "Added to watchlist" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getWatchlist = async (req, res) => {
  const { userId } = req.params;
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input("userId", sql.Int, userId)
      .query("SELECT * FROM watchlist WHERE userId = @userId ORDER BY createdAt DESC");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.deleteFromWatchlist = async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await sql.connect();
    await pool
      .request()
      .input("id", sql.Int, id)
      .query("DELETE FROM watchlist WHERE id = @id");

    res.status(200).json({ msg: "Deleted from watchlist" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

