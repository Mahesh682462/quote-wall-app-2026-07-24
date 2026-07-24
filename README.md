# Quote Wall App

A simple full-stack web application for sharing and viewing inspiring quotes. It features a React frontend, a Node.js/Express backend, and a MySQL database.

## Features

- View a list of existing quotes.
- Add new quotes with text and author.

## Technologies

- **Frontend**: ReactJS (served via CDN with in-browser Babel transpilation)
- **Backend**: Node.js with Express
- **Database**: MySQL

## Setup and Run

### 1. Database Setup

Ensure MySQL is running on your machine. Create the database and table using the provided `db.sql` file:

```bash
mysql -u your_username -p < db.sql
```

Replace `your_username` with your MySQL username (e.g., `root`) and ensure you use the correct password. The script will create a database named `quote_wall_db` and a `quotes` table.

### 2. Backend Setup

1.  Navigate to the project root directory.
2.  Install Node.js dependencies:
    ```bash
    npm install express mysql2 cors
    ```
3.  Start the backend server:
    ```bash
    node server.js
    ```
    The server will run on `http://localhost:3001`.

### 3. Frontend Access

Open `public/index.html` in your web browser. The React application will load and connect to the running backend.

## Usage

-   The main page displays all quotes fetched from the database.
-   Use the form at the top to add a new quote. Enter the quote text and optionally an author, then click "Add Quote".