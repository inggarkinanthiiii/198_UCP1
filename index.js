const express = require('express');
const app = express();
const db = require('./models');
const { Hotel } = db;
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

db.sequelize.sync()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server started at http://localhost:${port}`);
    });
  })
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('🏨 Selamat Datang di API Hotel');
});

// CREATE
app.post('/hotel', async (req, res) => {
  try {
    const { tipeKamar, kapasitasTamu, fasilitas, tanggalPesan, lantai } = req.body;
    const hotel = await Hotel.create({ tipeKamar, kapasitasTamu, fasilitas, tanggalPesan, lantai });
    res.status(201).json(hotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ ALL
app.get('/hotel', async (req, res) => {
  try {
    const hotel = await Hotel.findAll();
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ BY ID
app.get('/hotel/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (hotel) res.json(hotel);
    else res.status(404).json({ message: 'Data hotel tidak ditemukan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE
app.put('/hotel/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (hotel) {
      await hotel.update(req.body);
      res.json({ message: 'Data hotel berhasil diperbarui', data: hotel });
    } else {
      res.status(404).json({ message: 'Data hotel tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
app.delete('/hotel/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findByPk(req.params.id);
    if (hotel) {
      await hotel.destroy();
      res.json({ message: 'Data hotel berhasil dihapus' });
    } else {
      res.status(404).json({ message: 'Data hotel tidak ditemukan' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
