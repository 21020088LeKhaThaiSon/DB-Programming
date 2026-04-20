## Plan: Build Classicmodels Website with React Frontend and Node.js Backend

Create a full-stack web application for the Classicmodels MySQL database, featuring REST API with Sequelize ORM, React frontend, statistics/reports with charts and pivot tables, search functionality for customers/orders/sales, and an AI-powered chatbot.

**Steps**
1. Set up project structure: Create backend/ and frontend/ folders in the workspace.
2. Backend setup: Initialize Node.js project in backend/, install Express, Sequelize, mysql2, cors, dotenv.
3. Database connection: Configure Sequelize to connect to Classicmodels MySQL DB using environment variables.
4. Define models: Create Sequelize models for all tables (customers, orders, orderdetails, products, etc.) based on the schema.
5. Create REST API routes: Implement endpoints for CRUD operations on customers, orders, products; add endpoints for statistics (e.g., sales by year, top customers), reports (e.g., order summaries), and search (filter customers/orders by criteria).
6. Frontend setup: Initialize React app in frontend/, install axios for API calls, Chart.js for charts, PivotTable.js for pivot tables, and a chatbot library (e.g., react-chatbot-kit or integrate OpenAI API).
7. Build frontend components: Create pages for dashboard (overview stats), customer management, order management, search interface, reports with charts and pivot tables.
8. Implement search: Add forms and filters for searching customers, orders, sales data, connecting to backend search endpoints.
9. Add charts and pivot tables: Use Chart.js to visualize sales data, customer distributions; use PivotTable.js for interactive data pivoting on orders/customers.
10. Implement chatbot: Integrate AI-powered chatbot for Q&A on database data, using OpenAI API or similar for natural language queries.
11. Connect frontend to backend: Use axios to fetch data from REST API in React components.
12. Styling and UI: Add basic CSS or use a library like Bootstrap for responsive design.
13. Testing: Run backend server, test API endpoints; run React app, test features like search, charts, chatbot.

**Relevant files**
- backend/package.json — Dependencies and scripts.
- backend/models/ — Sequelize model files (Customer.js, Order.js, etc.).
- backend/routes/ — API route files (customers.js, orders.js, reports.js).
- backend/server.js — Main server file.
- frontend/src/App.js — Main React app component.
- frontend/src/components/ — Components for Dashboard, Search, Charts, PivotTable, Chatbot.
- frontend/src/services/api.js — Axios service for API calls.
- .env — Environment variables for DB connection.

**Verification**
1. Start MySQL server and import mysqlsampledatabase.sql.
2. Run backend: npm start, verify API endpoints return data (e.g., GET /api/customers).
3. Run frontend: npm start, check dashboard loads, search works, charts render, pivot table interacts, chatbot responds.
4. Test specific features: Search for a customer, view sales chart, generate a report with pivot table, ask chatbot about sales data.

**Decisions**
- Backend: Node.js with Express and Sequelize ORM for MySQL.
- Frontend: React with Chart.js for charts, PivotTable.js for pivot tables.
- Chatbot: AI-powered using OpenAI API for natural language queries on data.
- Database: Use existing Classicmodels MySQL schema.
- No authentication specified, so keep it simple without login.
- Focus on core features: stats, reports, search for customers/orders/sales.
