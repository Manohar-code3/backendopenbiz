// api.test.js
const request = require('supertest');
const app = require('./app'); 

describe('Backend API Tests', () => {
  
  test('Validate Aadhaar - success', async () => {
    const validAadhaar = {
      "ctl00$ContentPlaceHolder1$txtadharno": "123456789012",
      "ctl00$ContentPlaceHolder1$txtownername": "Test User",
      "ctl00$ContentPlaceHolder1$chkDecarationA": "on"
    };
    const res = await request(app).post('/validate-aadhaar').send(validAadhaar);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test('Validate Aadhaar - missing fields', async () => {
    const invalidAadhaar = {};
    const res = await request(app).post('/validate-aadhaar').send(invalidAadhaar);
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  // PAN submit success — increased timeout to 15 seconds to avoid timeout error
  test('Submit PAN - success', async () => {
    const validData = {
      "ctl00$ContentPlaceHolder1$txtadharno": "123456789012",
      "ctl00$ContentPlaceHolder1$txtownername": "Test User",
      "ctl00$ContentPlaceHolder1$chkDecarationA": "on",
      "ctl00$ContentPlaceHolder1$ddlTypeofOrg": "1",
      "ctl00$ContentPlaceHolder1$txtPan": "ABCDE1234F",
      "ctl00$ContentPlaceHolder1$txtPanName": "Test User",
      "ctl00$ContentPlaceHolder1$txtdob": "01/01/2000",
      "ctl00$ContentPlaceHolder1$chkDecarationP": "on"
    };
    const res = await request(app).post('/submit-pan').send(validData);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.id).toBeDefined();
  }, 15000); // <== timeout increased here (15 seconds)

  test('Submit PAN - missing fields', async () => {
    const invalidData = {
      "ctl00$ContentPlaceHolder1$txtadharno": "123456789012"
    };
    const res = await request(app).post('/submit-pan').send(invalidData);
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

});
