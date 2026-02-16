# Hadiya Zone Transportation Authority - Backend API

## Setup Instructions

1. Install dependencies

```bash
cd hadiya-backend
npm install
```

2. Create the MySQL database (use your preferred client):

```sql
CREATE DATABASE IF NOT EXISTS `hadiya_transport` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Update the `.env` file in `hadiya-backend` with your DB credentials and `JWT_SECRET`.

Example `.env` values (already included as a starting point):

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=hadiya_transport
JWT_SECRET=hadiya_transport_secret_key_2024
JWT_EXPIRE=30d
NODE_ENV=development
```

4. Start the development server

```bash
npm run dev
```

API endpoints are mounted under `/api` (auth, users, news, services, announcements).
