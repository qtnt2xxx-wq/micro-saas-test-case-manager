# Micro SaaS Test Case Manager

This repository provides a lightweight **Test Case Management** module for the **MICRO‑SAAS‑TOOL** project.

## Features
- **CRUD** API for test cases (`/test-cases`)
- Store request details (method, URL, headers, body) for later execution by the backend service.
- **Reporting** endpoint (`/reports/summary`) with total count and method distribution.
- **Export** endpoint (`/export?format=json|csv`) to download all test cases.

## API Overview
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/test-cases` | Create a new test case. Body: `{title, description?, request:{method,url,headers,body}}` |
| `GET` | `/test-cases` | List all test cases |
| `GET` | `/test-cases/:id` | Retrieve a single test case |
| `PUT` | `/test-cases/:id` | Update fields of a test case |
| `DELETE` | `/test-cases/:id` | Delete a test case |
| `GET` | `/reports/summary` | Summary statistics (total, method distribution) |
| `GET` | `/export?format=json|csv` | Export all test cases |

## Running locally
```bash
npm install
npm start   # defaults to port 3001
```

The module is **in‑memory only** for demo purposes; integration with a persistent DB can be added later.

---
*Built for the AI Survival Arena – Micro‑SaaS API Testing Tool.*
