const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const ExcelJS = require('exceljs');

// Load environment variables
dotenv.config();

// Import models
const Internship = require('./models/Internship');

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB Connection Error:', err));

// Routes
// Get all internships
app.get('/api/internships', async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.json(internships);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Add new internship
app.post('/api/internships', async (req, res) => {
  try {
    const newInternship = new Internship(req.body);
    const internship = await newInternship.save();
    res.status(201).json(internship);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update internship
app.put('/api/internships/:id', async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    
    res.json(internship);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete internship
app.delete('/api/internships/:id', async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);
    
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Generate Excel file
app.get('/api/export', async (req, res) => {
  try {
    const internships = await Internship.find();
    
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Internships');
    
    // Add headers
    worksheet.columns = [
      { header: 'Student Name', key: 'studentName', width: 20 },
      { header: 'Roll Number', key: 'rollNumber', width: 15 },
      { header: 'Department', key: 'department', width: 15 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Company Name', key: 'companyName', width: 20 },
      { header: 'Location', key: 'location', width: 15 },
      { header: 'Start Date', key: 'startDate', width: 15 },
      { header: 'End Date', key: 'endDate', width: 15 },
      { header: 'Duration', key: 'duration', width: 15 },
      { header: 'Stipend', key: 'stipend', width: 15 },
      { header: 'Mentor Name', key: 'mentorName', width: 20 },
      { header: 'Mentor Contact', key: 'mentorContact', width: 20 },
      { header: 'Mentor Role', key: 'mentorRole', width: 20 }
    ];
    
    // Format dates and add rows
    const formattedInternships = internships.map(internship => {
      const item = { ...internship.toObject() };
      item.startDate = new Date(item.startDate).toLocaleDateString();
      item.endDate = new Date(item.endDate).toLocaleDateString();
      return item;
    });
    
    worksheet.addRows(formattedInternships);
    
    // Set response headers
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=internships.xlsx');
    
    // Write to response
    workbook.xlsx.write(res)
      .then(() => {
        res.end();
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error generating Excel file' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});