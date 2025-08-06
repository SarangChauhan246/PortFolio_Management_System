# 📊 Portfolio Management System – Backend

A Node.js + Express-based backend for managing investment strategies, assets, portfolios, and transactions using MySQL.

---

## 🚀 Getting Started

### 🔧 Installation

```bash
npm install
npm run dev  # or use nodemon index.js
🛠 Requirements
Node.js

MySQL

Postman (for testing)

🧠 Architecture
This project follows a clean architecture:

controllers/ → Handles HTTP logic

services/ → Business logic layer

models/ → SQL queries only

routes/ → API routes

db/connection.js → DB connection

🧩 Database Schema
Investment_Strategies
Field	    Type	       Description
strategy_id	INT (PK)	   Auto increment ID
name	    VARCHAR(100)   Strategy name
description	TEXT	       Strategy description

Assets
Field	Type	Description
asset_id	INT (PK)	Asset ID
symbol	VARCHAR(20)	e.g., AAPL, BTC
name	VARCHAR(100)	Full name
asset_type	ENUM	'Stock' or 'Crypto'
date	DATE	Date of price
close_price	DECIMAL	Price on date

Portfolio_Items
Field	Type	Description
item_id	INT (PK)	Item ID
strategy_id	INT (FK)	Links to Strategies
asset_id	INT (FK)	Links to Assets
quantity	DECIMAL	Units held
average_cost	DECIMAL	Buy average cost

Transactions
Field	Type	Description
transaction_id	INT (PK)	Transaction ID
item_id	INT (FK)	Links to Portfolio_Items
transaction_type	ENUM	'BUY' or 'SELL'
quantity	DECIMAL	Quantity bought/sold
price	DECIMAL	Price per unit
transaction_date	DATE	Date of transaction

📡 API Endpoints (CRUD)
🔹 Assets
GET /assets

GET /assets/:id

POST /assets

PUT /assets/:id

DELETE /assets/:id

🔹 Investment Strategies
GET /strategies

GET /strategies/:id

POST /strategies

PUT /strategies/:id

DELETE /strategies/:id

🔹 Portfolio Items
GET /portfolio-items

GET /portfolio-items/:id

POST /portfolio-items

PUT /portfolio-items/:id

DELETE /portfolio-items/:id

🔹 Transactions
GET /transactions

GET /transactions/:id

POST /transactions

PUT /transactions/:id

DELETE /transactions/:id

Sample Request (POST Asset)
http
Copy code
POST /assets
Content-Type: application/json

{
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "asset_type": "Stock",
  "date": "2025-08-04",
  "close_price": 175.35
}
✅ Testing
Use Postman to test APIs:

Start backend: npm run dev

Send requests to http://localhost:3000/assets, /transactions, etc.

Use JSON body where required

👨‍💻 Author
Built by Sarang – a passionate developer exploring clean architectures and full-stack systems.

🧾 License
MIT – Free to use and modify



