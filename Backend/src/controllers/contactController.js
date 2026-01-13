const db = require("../db/database");

// GET all contacts
exports.getAllContacts = (req, res) => {
  db.all("SELECT * FROM contacts", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

// GET contact by ID
exports.getContactById = (req, res) => {
  db.get("SELECT * FROM contacts WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Contact not found" });
    res.json(row);
  });
};

// CREATE contact
exports.createContact = (req, res) => {
  const { name, email, phone } = req.body;

  const query = "INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)";

  db.run(query, [name, email, phone], function (err) {
    if (err) {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(201).json({ id: this.lastID, name, email, phone });
  });
};

// UPDATE contact
exports.updateContact = (req, res) => {
  const { name, email, phone } = req.body;
  const { id } = req.params;

  const query =
    "UPDATE contacts SET name=?, email=?, phone=?, updated_at=CURRENT_TIMESTAMP WHERE id=?";

  db.run(query, [name, email, phone, id], function (err) {
    if (err) {
      return res.status(400).json({ error: "Email already exists" });
    }
    if (this.changes === 0)
      return res.status(404).json({ error: "Contact not found" });

    res.json({ message: "Contact updated" });
  });
};

// DELETE contact
exports.deleteContact = (req, res) => {
  db.run("DELETE FROM contacts WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Contact not found" });

    res.json({ message: "Contact deleted" });
  });
};
