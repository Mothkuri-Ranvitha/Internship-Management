# Internship Management System

A web-based system to efficiently manage internship details for students, including company information, duration, stipend, and mentor details. The application now features a separate frontend and backend architecture with MongoDB integration.

## Features

- Add student details (Name, Roll Number, Department, Email)
- Add internship company details (Company Name, Location, Duration, Stipend)
- Add mentor details (Name, Contact Info, Role)
- View all internship records in a dynamic table
- Update and delete existing records
- Generate an Excel sheet of all internship records with a single click
- MongoDB database for persistent storage
- Separate frontend and backend for flexible deployment

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Excel Export**: ExcelJS
- **Environment Variables**: dotenv

## Project Structure

```
Internship/
├── backend/               # Backend application
│   ├── models/            # MongoDB schemas
│   ├── .env               # Environment variables
│   ├── package.json       # Backend dependencies
│   └── server.js          # Express server
│
├── frontend/              # Frontend application
│   ├── app.js             # Frontend JavaScript
│   ├── config.js          # API configuration
│   ├── index.html         # Main HTML file
│   ├── package.json       # Frontend dependencies
│   └── styles.css         # CSS styles
│
├── DEPLOYMENT.md          # Deployment instructions
└── README.md              # Project documentation
```

## Setup Instructions

1. **Prerequisites**
   - Node.js (v12 or higher)
   - npm (v6 or higher)
   - MongoDB Atlas account (for cloud database) or local MongoDB installation

2. **Backend Setup**
   ```
   # Navigate to the backend directory
   cd backend
   
   # Install dependencies
   npm install
   
   # Create .env file with the following variables:
   # PORT=5000
   # MONGODB_URI=your_mongodb_connection_string
   
   # Start the backend server
   npm start
   ```

3. **Frontend Setup**
   ```
   # Navigate to the frontend directory
   cd frontend
   
   # Install serve (if not already installed)
   npm install -g serve
   
   # Serve the frontend
   serve -s .
   ```

4. **Access the Application**
   - Backend API will be available at `http://localhost:5000`
   - Frontend will be available at the URL shown in the terminal (typically `http://localhost:3000`)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on how to deploy both the frontend and backend for free.

## Usage Guide

### Adding a New Internship Record

1. Fill in the student details section (Name, Roll Number, Department, Email)
2. Fill in the company details section (Company Name, Location, Start Date, End Date, Duration, Stipend)
3. Fill in the mentor details section (Name, Contact Info, Role)
4. Click the "Add Record" button to save the information

### Viewing Internship Records

- All internship records are displayed in a table below the form
- The table shows key information for each record

### Updating an Internship Record

1. Click the edit (pencil) icon next to the record you want to update
2. The form will be populated with the record's current information
3. Make your changes to the form
4. Click the "Update Record" button to save your changes

### Deleting an Internship Record

1. Click the delete (trash) icon next to the record you want to delete
2. Confirm the deletion when prompted

### Exporting to Excel

1. Click the "Export to Excel" button above the records table
2. An Excel file containing all internship records will be downloaded

## Data Storage

The application stores data in a local JSON file (`data.json`) in the project root directory. This can be extended to use MongoDB for more robust data storage.

## Future Enhancements

- User authentication and authorization
- Advanced filtering and searching capabilities
- Data visualization and reporting
- Email notifications for internship updates
- Mobile-responsive design improvements

## License

This project is licensed under the MIT License.