const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = (db) => async (req, res) => {
  try {
    const { username, email, password } = req.body;
    let image = req.file ? req.file.filename : null;
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (username, email, password, image) VALUES (?, ?, ?, ?)",
      [username, email, hashedPassword, image],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({ id: result.insertId, username, email, image });
      }
    );
  } catch (err) {
    res.status(500).json(err);
  }
};

const login = (db) => async (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) return res.status(404).json("User not found");

      const user = results[0];
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(400).json("Wrong password");

      const token = jwt.sign(
        { id: user.id, isAdmin: user.isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: "3d" }
      );

      const { password: pwd, ...others } = user;
      res.status(200).json({ ...others, token });
    }
  );
};

module.exports = { register, login };
