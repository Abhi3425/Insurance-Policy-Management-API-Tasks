# Insurance Policy Management API

A robust RESTful API built with Node.js, Express, and MongoDB for comprehensive management of insurance policies.

## 🚀 Features

*   **Full CRUD Operations:** Create, Read, Update, and Delete insurance policies.
*   **Advanced Data Validation:** Mongoose schema validations ensure data integrity (e.g., positive premium amounts, valid date structures where `endDate` must be after `startDate`).
*   **Dynamic Querying:**
    *   **Filtering:** Filter policies by `policyType` and `isActive` status.
    *   **Pagination:** Built-in `page` and `limit` support for efficiently retrieving large lists of policies.
*   **Global Request Logging:** Custom middleware logs all incoming HTTP requests with timestamps and methods.
*   **Robust Error Handling:** gracefully handles duplicate key errors (MongoDB 11000) and invalid MongoDB ObjectIDs.

## 🛠️ Tech Stack

*   **Runtime:** [Node.js](https://nodejs.org/)
*   **Framework:** [Express.js](https://expressjs.com/)
*   **Database:** [MongoDB](https://www.mongodb.com/)
*   **ODM:** [Mongoose](https://mongoosejs.com/)

## 📋 Prerequisites

*   Node.js installed
*   MongoDB installed and running locally, or a MongoDB Atlas connection string.

## ⚙️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd assignment
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root directory and configure the following variables:
    ```env
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/insurance_policy_api
    ```
    *(Replace the `MONGODB_URI` with your own connection string if not using localhost).*

4.  **Start the server:**
    ```bash
    node server.js
    ```
    The server should now be running on `http://localhost:3000`.

## 📍 API Endpoints

### Policies

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/policies` | Create a new insurance policy. |
| `GET` | `/policies` | Get all policies. Supports query parameters for filtering (`policyType`, `isActive`) and pagination (`page`, `limit`). Example: `/policies?page=1&limit=5&policyType=Health`|
| `GET` | `/policies/:id` | Get a specific policy by its ID. |
| `PUT` | `/policies/:id` | Update a policy by its ID. |
| `DELETE` | `/policies/:id` | Delete a policy by its ID. |

### Example Request Body (POST/PUT)

```json
{
  "policyNumber": "POL-1002",
  "policyHolderName": "John Doe",
  "policyType": "Health",
  "premiumAmount": 150.50,
  "startDate": "2024-01-01T00:00:00.000Z",
  "endDate": "2025-01-01T00:00:00.000Z",
  "isActive": true
}
```

## 📂 Project Structure

```
├── controllers/
│   └── policyController.js   # Handles business logic and database interactions
├── models/
│   └── Policy.js             # Mongoose schema and data validation
├── routes/
│   └── policyRoutes.js       # Maps HTTP verbs/endpoints to controller functions
├── .env                      # Environment variables
├── package.json              # App metadata and dependencies
└── server.js                 # Entry point: Server setup, DB connection, middleware
```
