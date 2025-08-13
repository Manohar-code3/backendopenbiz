const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(bodyParser.json());

// Aadhaar step fields
const aadhaarFields = [
  { name: 'ctl00$ContentPlaceHolder1$txtadharno', label: 'Aadhaar Number', required: true, validation: /^[0-9]{12}$/ },
  { name: 'ctl00$ContentPlaceHolder1$txtownername', label: 'Name as per Aadhaar', required: true },
  { name: 'ctl00$ContentPlaceHolder1$chkDecarationA', label: 'Declaration for Aadhaar', required: true }
];

// PAN step fields
const panFields = [
  { name: 'ctl00$ContentPlaceHolder1$ddlTypeofOrg', label: 'Type of Organisation', required: true },
  { name: 'ctl00$ContentPlaceHolder1$txtPan', label: 'PAN Number', required: true, validation: /^[A-Z]{5}[0-9]{4}[A-Z]$/ },
  { name: 'ctl00$ContentPlaceHolder1$txtPanName', label: 'Name as per PAN', required: true },
  { name: 'ctl00$ContentPlaceHolder1$txtdob', label: 'Date of Birth', required: true, validation: /^\d{2}\/\d{2}\/\d{4}$/ },
  { name: 'ctl00$ContentPlaceHolder1$chkDecarationP', label: 'Declaration for PAN', required: true }
];

function validateFields(data, fields) {
  const errors = [];
  for (const field of fields) {
    if (field.required && (!data[field.name] || data[field.name] === "")) {
      errors.push(`${field.label} is required`);
    }
    if (field.validation && data[field.name] && !field.validation.test(data[field.name])) {
      errors.push(`${field.label} format is invalid`);
    }
  }
  return errors;
}

// Routes
app.post('/validate-aadhaar', (req, res) => {
  const errors = validateFields(req.body, aadhaarFields);
  if (errors.length > 0) return res.status(400).json({ success: false, errors });
  res.json({ success: true });
});

app.post('/submit-pan', async (req, res) => {
  const aadhaarErrors = validateFields(req.body, aadhaarFields);
  if (aadhaarErrors.length > 0) return res.status(400).json({ success: false, errors: aadhaarErrors });

  const panErrors = validateFields(req.body, panFields);
  if (panErrors.length > 0) return res.status(400).json({ success: false, errors: panErrors });

  try {
    const saved = await prisma.udyamRegistration.create({
      data: {
        aadhaarNumber: req.body['ctl00$ContentPlaceHolder1$txtadharno'],
        aadhaarName: req.body['ctl00$ContentPlaceHolder1$txtownername'],
        organisationType: req.body['ctl00$ContentPlaceHolder1$ddlTypeofOrg'],
        panNumber: req.body['ctl00$ContentPlaceHolder1$txtPan'],
        panName: req.body['ctl00$ContentPlaceHolder1$txtPanName'],
        dateOfBirth: req.body['ctl00$ContentPlaceHolder1$txtdob']
      }
    });
    res.json({ success: true, id: saved.id });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ success: false, error: "Database error" });
  }
});

module.exports = app;
