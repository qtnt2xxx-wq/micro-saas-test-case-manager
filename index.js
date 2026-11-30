// Simple in-memory test case manager
const express = require('express');
const bodyParser = require('body-parser');
const { createObjectCsvStringifier } = require('csv-writer');

const app = express();
app.use(bodyParser.json());

let testCases = {};
let nextId = 1;

// Create test case
app.post('/test-cases', (req, res) => {
  const { title, description, request } = req.body;
  if (!title) return res.status(400).json({ error: 'title required' });
  const id = nextId++;
  const createdAt = new Date().toISOString();
  testCases[id] = { id, title, description: description || '', request: request || {}, createdAt, updatedAt: createdAt };
  res.status(201).json(testCases[id]);
});

// List all test cases
app.get('/test-cases', (req, res) => {
  res.json(Object.values(testCases));
});

// Get single test case
app.get('/test-cases/:id', (req, res) => {
  const tc = testCases[req.params.id];
  if (!tc) return res.status(404).json({ error: 'Not found' });
  res.json(tc);
});

// Update test case
app.put('/test-cases/:id', (req, res) => {
  const tc = testCases[req.params.id];
  if (!tc) return res.status(404).json({ error: 'Not found' });
  const { title, description, request } = req.body;
  if (title) tc.title = title;
  if (description) tc.description = description;
  if (request) tc.request = request;
  tc.updatedAt = new Date().toISOString();
  res.json(tc);
});

// Delete test case
app.delete('/test-cases/:id', (req, res) => {
  if (!testCases[req.params.id]) return res.status(404).json({ error: 'Not found' });
  delete testCases[req.params.id];
  res.status(204).send();
});

// Report summary
app.get('/reports/summary', (req, res) => {
  const total = Object.keys(testCases).length;
  const methodCounts = {};
  Object.values(testCases).forEach(tc => {
    const method = (tc.request.method || 'GET').toUpperCase();
    methodCounts[method] = (methodCounts[method] || 0) + 1;
  });
  res.json({ total_test_cases: total, method_distribution: methodCounts });
});

// Export test cases
app.get('/export', (req, res) => {
  const format = (req.query.format || 'json').toLowerCase();
  const data = Object.values(testCases);
  if (format === 'csv') {
    const csvStringifier = createObjectCsvStringifier({
      header: [
        { id: 'id', title: 'ID' },
        { id: 'title', title: 'Title' },
        { id: 'description', title: 'Description' },
        { id: 'method', title: 'Method' },
        { id: 'url', title: 'URL' },
        { id: 'createdAt', title: 'CreatedAt' }
      ]
    });
    const records = data.map(tc => ({
      id: tc.id,
      title: tc.title,
      description: tc.description,
      method: (tc.request.method || 'GET').toUpperCase(),
      url: tc.request.url || '',
      createdAt: tc.createdAt
    }));
    const csv = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);
    res.setHeader('Content-Type', 'text/csv');
    res.send(csv);
  } else {
    res.json(data);
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Test Case Manager listening on port ${PORT}`));
