# 🎬 MovieHub: Movie Catalog (Backend)

## 🌟 Project Overview

The **MovieHub Backend** is a **REST API server** designed to provide data to the MovieHub frontend.

It is responsible for fetching, filtering, and processing movie data, as well as integrating with public sources (like TMDB) or an internal database.
The server is built on **Node.js** using **Express**, features a clean modular structure, supports **CORS**, robust error handling, and is configured for seamless deployment on **Vercel**.

## ✨ Key Features

- **Movies API:** Retrieve a list of popular movies.
- **Search:** Search for movies by title.
- **Movie Details:** Detailed information for a specific movie ID.
- **Pagination:** Server-side pagination for efficient handling of large datasets.
- **Favorites (optional):** Mark favorite movies (future persistence to a database).
- **CORS Enabled:** Supports cross-origin requests from the frontend.
- **Environment Config:** Separate configuration for development and production.

---

## 🛠️ Technology Stack

| Category                   | Technology                    | Purpose                                          |
| :------------------------- | :---------------------------- | :----------------------------------------------- |
| **Runtime**                | Node.js (v18+)                | Execution environment for server-side code       |
| **Framework**              | Express.js                    | Primary web framework for building the REST API  |
| **Data Source**            | (Optional) MongoDB / TMDB API | Source of movie data                             |
| **Environment Config**     | `dotenv`                      | Management of environment variables              |
| **Deployment**             | Vercel                        | Hosting and production deployment of the backend |
| **HTTP Client (for APIs)** | `axios`                       | Making calls to external APIs (e.g., TMDB)       |

---

## 📦 Installation and Setup

### 1\. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/movie-hub-backend.git
cd movie-hub-backend
```

### 2\. Install Dependencies

```bash
npm install
```

### 3\. Configure Environment Variables

Create a file named **`.env`** in the project root.

**Example:**

```
PORT=3000
BASE_URL=https://api.themoviedb.org/3
API_KEY=YOUR_TMDB_API_KEY
```

🧩 **Note:** If you are not using TMDB, simply adapt the code to your own data source or MongoDB setup.

### 4\. Run Locally

```bash
npm run dev
```

The API will be available at:

👉 **`http://localhost:3000/api`**

### 5\. Build and Run in Production

```bash
npm run build
npm start
```

---

## 🗺️ API Endpoints

| Method | Endpoint                          | Description                                 |
| :----- | :-------------------------------- | :------------------------------------------ |
| `GET`  | `/api/movies/popular`             | Returns a paginated list of popular movies  |
| `GET`  | `/api/movies/search?query=batman` | Searches for movies by title                |
| `GET`  | `/api/movies/:id`                 | Detailed information about a specific movie |
| `GET`  | `/api/status`                     | Test route to check server availability     |

---

## 🧩 Project Structure

```
movie-hub-backend/
│
├── src/
│   ├── app.ts                # Express application initialization
│   ├── server.ts             # Application entry point
│   ├── routes/
│   │   ├── movies.routes.ts  # Movie-specific routes
│   │   └── index.ts          # Route index/entry
│   ├── controllers/
│   │   └── movies.controller.ts  # Request handling logic
│   ├── services/
│   │   └── movie.service.ts      # Logic for interacting with external API/DB
│   ├── middlewares/
│   │   └── errorHandler.ts       # Global error handling
│   ├── utils/
│   │   └── http.ts               # HTTP utility functions
│   └── config/
│       └── env.ts                # Reading and validating .env variables
│
├── package.json
├── tsconfig.json
├── .env.example
└── vercel.json
```

---

## ⚙️ Deployment on Vercel

1.  Go to **vercel.com**.
2.  Import your GitHub repository.
3.  Specify the project root directory (if necessary).
4.  Configure the following settings:
    - **Build Command:** `npm run build`
    - **Output Directory:** `dist`
5.  Add your **`.env`** variables in the "Environment Variables" section.

After deployment, your API will be available at a URL like:
`https://movie-hub-backend.vercel.app/api/movies/popular`

---

## 🚀 Example Response

```json
{
  "page": 1,
  "results": [
    {
      "id": 603,
      "title": "The Matrix",
      "release_date": "1999-03-30",
      "poster_path": "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      "overview": "A computer hacker learns about the true nature of reality..."
    }
  ],
  "total_pages": 500,
  "total_results": 10000
}
```
