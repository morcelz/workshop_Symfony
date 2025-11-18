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

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install JSON Server (if not already installed)

```bash
npm install -g json-server
```

### 3. Run JSON Server (Mock Backend)

In one terminal window, start the JSON Server:

```bash
json-server --watch db.json --port 3000
```

The API will be available at `http://localhost:3000/students`

### 4. Run Angular Development Server

In another terminal window:

```bash
ng serve -o
```

Or:

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:4200/`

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

The app uses JSON Server to mock a REST API:

- `GET /students` - Get all students
- `GET /students/:id` - Get student by ID
- `POST /students` - Create new student
- `PUT /students/:id` - Update student
- `DELETE /students/:id` - Delete student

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
