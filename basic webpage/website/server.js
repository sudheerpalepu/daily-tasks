const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // or your MySQL user
  password: '',         // or your MySQL password
  database: 'tracker'   // database name
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL connected");
});

// API endpoint to save location
app.post('/save-location', (req, res) => {
  const { mobile, latitude, longitude } = req.body;

  const sql = 'INSERT INTO locations (mobile, latitude, longitude) VALUES (?, ?, ?)';
  db.query(sql, [mobile, latitude, longitude], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to save location' });
    }
    res.json({ message: 'Location saved successfully' });
  });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
