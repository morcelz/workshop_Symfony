# Student Manager App

A full-stack Angular application for managing students with CRUD operations.

## Features

- ✅ View list of students
- ✅ Add new student
- ✅ Edit existing student
- ✅ Delete student
- ✅ Age validation (students must be at least 20 years old)

## Prerequisites

- Node.js (v22.12.0 or higher)
- npm (11.3.0 or higher)
- Angular CLI (installed globally)
- Java 17+
- Maven 3.9+

## Setup Instructions

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Prepare the Spring Boot Backend

```bash
cd student-api
mvn clean package
```

### 3. Run the Backend (H2 In-Memory Database)

```bash
cd student-api
mvn spring-boot:run
```

- Base URL: `http://localhost:8081/api/students`
- H2 Console: `http://localhost:8081/h2` (JDBC URL `jdbc:h2:mem:studentsdb`, user `sa`, blank password)

### 4. Run the Angular Development Server

In a new terminal (from the repo root):

```bash
ng serve -o
```

Or:

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:4200/`

### 5. (Optional) Switch to PostgreSQL

1. Install PostgreSQL 16+, create a database and user:
   ```sql
   CREATE DATABASE studentsdb;
   CREATE USER studentuser WITH ENCRYPTED PASSWORD 'studentpass';
   GRANT ALL PRIVILEGES ON DATABASE studentsdb TO studentuser;
   ```
2. Update `student-api/src/main/resources/application.properties` with the PostgreSQL settings documented in the file.
3. Restart the backend: `mvn clean spring-boot:run`.

Your data will now persist in PostgreSQL.

## Project Structure

```
src/app/
├── components/
│   ├── students-list/      # List view component
│   └── student-form/       # Add/Edit form component
├── models/
│   └── student.model.ts    # Student interface
├── services/
│   └── student.service.ts  # HTTP service for API calls
├── app.routes.ts           # Routing configuration
└── app.config.ts           # App configuration
```

## API Endpoints

The Angular frontend talks to the Spring Boot REST API exposed at `http://localhost:8081/api/students`:

- `GET /api/students` - Get all students
- `GET /api/students/{id}` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

## Validation Rules

- First Name: Required, minimum 2 characters
- Last Name: Required, minimum 2 characters
- Birth Date: Required, student must be at least 20 years old

## Testing

1. **Add a student**: Click "Add Student" button and fill in the form
2. **Edit a student**: Click "Edit" button on any student row
3. **Delete a student**: Click "Delete" button and confirm
4. **Age validation**: Try adding a student with birth date that makes them less than 20 years old - validation error should appear

## Notes

- The `db.json` file will be automatically updated by JSON Server when you add/edit/delete students
- Bootstrap 5 is included via CDN for styling
- The app uses Angular standalone components (Angular 20+)
