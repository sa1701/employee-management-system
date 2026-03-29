# Employee Management System

A full-stack web application for managing employee records, built with Node.js and MySQL. Features session-based authentication, employee profile viewing, and job title management.

## Features

- **User Authentication** -- Secure login system with session management
- **Employee Profiles** -- View detailed employee information (name, email, salary, job type, gender)
- **Title Management** -- Browse employee job titles and add new title records
- **Session Handling** -- Server-side session tracking with login/logout flow
- **Database Integration** -- Full MySQL backend with automated schema setup scripts

## Tech Stack

| Layer      | Technology             |
|------------|------------------------|
| Runtime    | Node.js                |
| Server     | Node.js HTTP module    |
| Database   | MySQL                  |
| Sessions   | express-session        |
| Frontend   | HTML, CSS, JavaScript  |

## Project Structure

```
├── package.json
├── CSIT128_Lab8_Week10/
│   ├── demo_db_example_login.js      # Main application server (port 8080)
│   ├── myModule.js                   # Database queries, routing, and business logic
│   ├── mySession.js                  # Session management module
│   ├── demo_db_example_create_db.js  # Database creation script
│   ├── demo_db_example_create_table.js # Table schema creation script
│   ├── login.html                    # Login page with error handling
│   ├── homepage.html                 # Dashboard with navigation
│   ├── userprofile.html              # Employee profile display
│   ├── title.html                    # Employee titles listing
│   └── add_title.html                # Add new title form
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL](https://dev.mysql.com/downloads/) (v5.7 or higher)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MySQL

Open `CSIT128_Lab8_Week10/myModule.js`, `demo_db_example_create_db.js`, and `demo_db_example_create_table.js`, then update the MySQL connection credentials:

```js
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD",
    database: "csit128_example"
});
```

### 3. Initialize the Database

Run the setup scripts in order:

```bash
cd CSIT128_Lab8_Week10

# Step 1: Create the database
node demo_db_example_create_db.js

# Step 2: Create the employee table
node demo_db_example_create_table.js
```

### 4. Seed the Database

Connect to MySQL and insert at least one employee record:

```sql
USE csit128_example;

INSERT INTO employee (emp_id, emp_f_name, emp_l_name, emp_email, emp_salary, emp_birthdate, emp_joining_date, emp_job_type, emp_gender, emp_username, emp_password)
VALUES (1, 'John', 'Doe', 'john.doe@example.com', 75000.00, '1990-05-15', '2020-01-10', 'Full-Time', 'M', 'johndoe', 'password123');
```

### 5. Start the Server

```bash
cd CSIT128_Lab8_Week10
node demo_db_example_login.js
```

The application will be available at **http://localhost:8080**.

## Usage

1. Navigate to `http://localhost:8080` to reach the login page
2. Enter valid employee credentials to authenticate
3. From the home page, access:
   - **My Profile** -- View your employee details
   - **My Titles** -- Browse your job titles
   - **Logout** -- End your session

## Database Schema

### `employee` Table

| Column            | Type          | Description         |
|-------------------|---------------|---------------------|
| `emp_id`          | INT (PK)      | Employee ID         |
| `emp_f_name`      | VARCHAR(50)   | First name          |
| `emp_l_name`      | VARCHAR(50)   | Last name           |
| `emp_email`       | VARCHAR(255)  | Email address       |
| `emp_salary`      | DECIMAL(11,2) | Salary              |
| `emp_birthdate`   | DATE          | Date of birth       |
| `emp_joining_date`| DATE          | Date of joining     |
| `emp_job_type`    | VARCHAR(50)   | Job type            |
| `emp_gender`      | CHAR          | Gender              |
| `emp_username`    | VARCHAR(50)   | Login username      |
| `emp_password`    | VARCHAR(50)   | Login password      |

### `title` Table

| Column             | Type         | Description          |
|--------------------|--------------|----------------------|
| `title_desc`       | VARCHAR      | Title description    |
| `title_start_date` | DATE         | Title start date     |
| `emp_id`           | INT (FK)     | Associated employee  |

## License

This project is provided for educational purposes.
