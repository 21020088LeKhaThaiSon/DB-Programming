# Classicmodels Web App (React + Node.js + Sequelize)

Ứng dụng full-stack để khai thác dữ liệu từ database mẫu **Classicmodels** (`mysqlsampledatabase.sql`).

## Tính năng hiện có

- Dashboard doanh số theo năm (Chart.js)
- Danh sách và tìm kiếm khách hàng
- Danh sách và tìm kiếm đơn hàng
- Báo cáo:
  - Sales by year
  - Top customers
  - Order summary
  - Pivot data cho orders/customers
- Chatbot API dạng rule-based (stub, chưa tích hợp OpenAI)

## Kiến trúc dự án

- `backend/`: REST API (Express + Sequelize + MySQL)
- `frontend/`: giao diện React
- `mysqlsampledatabase.sql`: script tạo và nạp dữ liệu database

## Yêu cầu môi trường

- Node.js 18+ (khuyến nghị LTS mới)
- MySQL 8+ (hoặc MariaDB tương thích)
- npm

## 1) Chuẩn bị database

Tạo database và import dữ liệu từ file SQL:

```bash
mysql -u root -p < mysqlsampledatabase.sql
```

Hoặc import bằng MySQL Workbench vào schema `classicmodels`.

## 2) Cấu hình backend

Tạo file `backend/.env` với nội dung mẫu:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=classicmodels
PORT=5000
```

## 3) Cài dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

## 4) Chạy ứng dụng

Mở 2 terminal riêng:

### Terminal 1: chạy backend

```bash
cd backend
npm run dev
```

Backend chạy tại: `http://localhost:5000`

### Terminal 2: chạy frontend

```bash
cd frontend
npm start
```

Frontend chạy tại: `http://localhost:3000`

## API chính

### Customers

- `GET /api/customers`
- `GET /api/customers/search?q=&city=&country=`
- `GET /api/customers/:id`
- `POST /api/customers`
- `PUT /api/customers/:id`
- `DELETE /api/customers/:id`

### Orders

- `GET /api/orders`
- `GET /api/orders/search?q=&status=&startDate=&endDate=`
- `GET /api/orders/:id`
- `POST /api/orders`
- `PUT /api/orders/:id`
- `DELETE /api/orders/:id`

### Products

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Reports

- `GET /api/reports/sales-by-year`
- `GET /api/reports/top-customers`
- `GET /api/reports/order-summary`
- `GET /api/reports/pivot-orders`

### Chatbot

- `POST /api/chatbot/chat`

Body mẫu:

```json
{
  "question": "Doanh số năm nay thế nào?"
}
```

## Build frontend production

```bash
cd frontend
npm run build
```

## Lưu ý

- Frontend hiện dùng `react-scripts` 5.0.1 nên `npm audit` có thể báo một số vulnerability gián tiếp.
- Chatbot hiện là bản stub để kiểm thử luồng; có thể nâng cấp sang OpenAI API ở bước tiếp theo.

## Định hướng nâng cấp tiếp

- Tích hợp OpenAI cho chatbot
- Nâng cao tìm kiếm (filter/sort/pagination)
- Tối ưu UI pivot table gọn và dễ dùng hơn
- Bổ sung biểu đồ trực quan cho doanh số/khách hàng
