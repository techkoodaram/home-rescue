require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('Could not connect to MongoDB:', err.message);
    if (err.message.includes('ENOTFOUND')) {
      console.warn('HINT: Check if your MONGO_URI is correct and if you have internet access.');
    }
  });

process.on('exit', (code) => {
  console.log(`Process about to exit with code: ${code}`);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});


// Models
const Settings = require('./models/Settings');

// Routes
// Get application settings (initializes if none exists)
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({});
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    console.error('Error fetching settings:', err);
    res.status(500).json({ error: err.message });
  }
});

// Update settings
app.patch('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add contact
app.post('/api/contacts', async (req, res) => {
  try {
    const settings = await Settings.findOne() || new Settings({});
    settings.contacts.push(req.body);
    await settings.save();
    res.json(settings.contacts[settings.contacts.length - 1]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update contact
app.patch('/api/contacts/:id', async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (!settings) return res.status(404).json({ error: 'Settings not found' });
    
    const contact = settings.contacts.id(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    
    Object.assign(contact, req.body);
    await settings.save();
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete contact
app.delete('/api/contacts/:id', async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (!settings) return res.status(404).json({ error: 'Settings not found' });
    
    settings.contacts.pull(req.params.id);
    await settings.save();
    res.json({ message: 'Contact deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update medical info
app.patch('/api/medical', async (req, res) => {
  try {
    const settings = await Settings.findOne() || new Settings({});
    settings.medicalInfo = { ...settings.medicalInfo.toObject(), ...req.body };
    await settings.save();
    res.json(settings.medicalInfo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
