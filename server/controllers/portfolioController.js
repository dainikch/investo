const sql = require("mssql");

// Add new stock to portfolio
exports.addToPortfolio = async (req, res) => {
  const { userId, symbol, quantity, purchasePrice } = req.body;

  try {
    const pool = await sql.connect();
    await pool.request()
      .input("userId", sql.Int, userId)
      .input("symbol", sql.NVarChar, symbol)
      .input("quantity", sql.Int, quantity)
      .input("purchasePrice", sql.Decimal(10, 2), purchasePrice)
      .query(`
        INSERT INTO portfolio (userId, symbol, quantity, purchasePrice) 
        VALUES (@userId, @symbol, @quantity, @purchasePrice)
      `);

    res.status(201).json({ msg: "Added to portfolio" });
  } catch (err) {
    console.error("Insert error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Get all portfolio items for a user
exports.getPortfolio = async (req, res) => {
  const { userId } = req.params;

  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input("userId", sql.Int, userId)
      .query(`
        SELECT * FROM portfolio WHERE userId = @userId ORDER BY buyDate DESC
      `);

    res.json(result.recordset);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};
