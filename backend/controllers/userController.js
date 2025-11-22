const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const getUser = (db) => (req, res) => {
  db.query(
    "SELECT id, username, email, image, isAdmin FROM users WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) return res.status(404).json("User not found");
      res.status(200).json(results[0]);
    }
  );
};

const updateUser = (db) => async (req, res) => {
  const { username, email, password } = req.body;
  let image = req.file ? req.file.filename : null;

  if (req.user.id !== parseInt(req.params.id) && !req.user.isAdmin)
    return res.status(403).json("Not allowed");

  db.query(
    "SELECT image FROM users WHERE id = ?",
    [req.params.id],
    async (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) return res.status(404).json("User not found");

      const oldImage = results[0].image;
      const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

      const sql = `
        UPDATE users SET 
          username = COALESCE(?, username),
          email = COALESCE(?, email),
          password = COALESCE(?, password),
          image = COALESCE(?, image)
        WHERE id = ?
      `;

      db.query(
        sql,
        [username, email, hashedPassword, image, req.params.id],
        (err) => {
          if (err) return res.status(500).json(err);

          if (image && oldImage) {
            const oldPath = path.join(__dirname, "../uploads", oldImage);
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
          }

          res.status(200).json("User updated successfully");
        }
      );
    }
  );
};

const deleteUser = (db) => (req, res) => {
  if (req.user.id === parseInt(req.params.id) || req.user.isAdmin) {
    db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err) => {
      if (err) return res.status(500).json(err);
      res.status(200).json("User deleted");
    });
  } else {
    res.status(403).json("Not allowed");
  }
};

module.exports = { getUser, updateUser, deleteUser };
