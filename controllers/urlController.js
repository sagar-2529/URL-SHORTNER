const Url = require('../models/Url');
const { encode } = require('../utils/base62');

let counter = 1000;

exports.shortenUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    counter++;
    const shortCode = encode(counter);

    const newUrl = await Url.create({ longUrl, shortCode });

    res.json({
      shortUrl: `http://localhost:3000/${shortCode}`
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ shortCode: code });

    if (!url) return res.status(404).send("Not found");

    res.redirect(url.longUrl);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};