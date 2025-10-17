# 🧩 HNG Stage 0 — Backend Task

## 📘 Description
This project is part of the **HNG Internship (Stage 0 - Backend)**.  
It’s a simple RESTful API that returns user profile details, the current UTC timestamp, and a random cat fact fetched dynamically from the [Cat Facts API](https://catfact.ninja/fact).

---

## 🚀 Endpoint
**GET** `/me`

### ✅ Example Response
```json
{
  "status": "success",
  "user": {
    "email": "Mglory360@gmail.com",
    "name": "Oparaocha Glory Mmachi",
    "stack": "Node.js, Express.js, Axios"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats sleep 70% of their lives."
}

git clone https://github.com/<your-username>/hng-stage0-backend.git
cd hng-stage0

npm install
npm start

