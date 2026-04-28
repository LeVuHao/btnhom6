# Student API

API quản lý sinh viên xây dựng với Node.js, Express và MongoDB.

## Cài đặt

```bash
npm install
```

## Cấu hình

Tạo file `.env` từ `.env.example`:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/student_db
```

## Chạy server

```bash
# Production
npm start

# Development (nodemon)
npm run dev
```

## Cấu trúc project

```
src/
├── app.js                  # Entry point
├── models/
│   └── Student.js          # Mongoose model
├── services/
│   └── studentService.js   # Business logic
├── controllers/
│   └── studentController.js
├── routes/
│   └── studentRoutes.js
└── middlewares/
    └── index.js            # validateObjectId, errorHandler, logger
```

## API Endpoints

### CRUD cơ bản

| Method | URL | Mô tả |
|--------|-----|-------|
| POST | /api/students | Tạo sinh viên |
| GET | /api/students | Lấy danh sách (có pagination & filter) |
| GET | /api/students/:id | Lấy chi tiết |
| PUT | /api/students/:id | Cập nhật |
| DELETE | /api/students/:id | Xóa (soft delete) |

### Query params cho GET /api/students
- `page` (default: 1)
- `limit` (default: 10)
- `major` (IT | Business | Design | Marketing)

### Cập nhật điểm

| Method | URL | Body |
|--------|-----|------|
| PATCH | /api/students/:id/score | `{ "score": 85 }` |

### API nâng cao

| Method | URL | Mô tả |
|--------|-----|-------|
| GET | /api/students/top?limit=5 | Top sinh viên theo điểm |
| GET | /api/students/stats/avg | Điểm trung bình |
| GET | /api/students/search?q=keyword | Tìm kiếm theo tên |
