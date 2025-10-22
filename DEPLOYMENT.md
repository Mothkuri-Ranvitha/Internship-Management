# Deployment Guide for Internship Management System

This guide explains how to deploy both the frontend and backend of the Internship Management System for free.

## Backend Deployment (Node.js + MongoDB)

### Setting up MongoDB Atlas (Free Tier)

1. **Create a MongoDB Atlas Account**:
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account
   - Create a new project

2. **Create a Free Cluster**:
   - Click "Build a Database"
   - Select "FREE" tier
   - Choose a cloud provider (AWS, Google Cloud, or Azure) and region
   - Click "Create Cluster" (takes a few minutes to provision)

3. **Set Up Database Access**:
   - Go to "Database Access" in the security section
   - Add a new database user with password authentication
   - Give the user "Read and Write to Any Database" permissions
   - Save the username and password for later

4. **Configure Network Access**:
   - Go to "Network Access" in the security section
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for development) or add specific IPs
   - Click "Confirm"

5. **Get Connection String**:
   - Once your cluster is created, click "Connect"
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user's password
   - Replace `myFirstDatabase` with `internship_db`

### Deploy Backend to Render (Free Tier)

1. **Create a Render Account**:
   - Go to [Render](https://render.com/)
   - Sign up for a free account

2. **Create a New Web Service**:
   - Click "New" and select "Web Service"
   - Connect your GitHub repository or use the "Upload" option
   - Configure your service:
     - Name: `internship-management-backend`
     - Root Directory: `backend` (if your repo has both frontend and backend)
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `node server.js`

3. **Add Environment Variables**:
   - In the "Environment" section, add:
     - `PORT`: `10000` (Render assigns a port automatically, but we set this as fallback)
     - `MONGODB_URI`: Your MongoDB Atlas connection string

4. **Deploy**:
   - Click "Create Web Service"
   - Wait for the deployment to complete
   - Note the URL provided by Render (e.g., `https://internship-management-backend.onrender.com`)

## Frontend Deployment (Static Site)

### Deploy Frontend to Netlify (Free Tier)

1. **Create a Netlify Account**:
   - Go to [Netlify](https://www.netlify.com/)
   - Sign up for a free account

2. **Prepare Your Frontend**:
   - Update the `config.js` file to point to your backend URL:
     ```javascript
     const API_URL = 'https://internship-management-backend.onrender.com'; // Your Render backend URL
     ```

3. **Deploy via Drag and Drop (Quick Method)**:
   - Go to Netlify dashboard
   - Drag and drop your `frontend` folder to the Netlify dashboard
   - Wait for the deployment to complete

4. **Deploy via GitHub (Recommended for Updates)**:
   - Click "New site from Git"
   - Connect your GitHub repository
   - Configure build settings:
     - Base directory: `frontend` (if your repo has both frontend and backend)
     - Build command: (leave empty for static site)
     - Publish directory: `.` (or the directory containing your HTML files)
   - Click "Deploy site"

5. **Configure Custom Domain (Optional)**:
   - In the Netlify dashboard, go to "Domain settings"
   - Click "Add custom domain" and follow the instructions

## Alternative Free Deployment Options

### Backend Alternatives
- **Railway**: Offers a free tier with limited usage
- **Fly.io**: Provides a generous free tier
- **Cyclic.sh**: Specifically designed for Node.js apps with MongoDB integration

### Frontend Alternatives
- **GitHub Pages**: Free hosting for static sites
- **Vercel**: Great for static sites with excellent free tier
- **Cloudflare Pages**: Free static site hosting with generous limits

## Local Development

1. **Backend**:
   ```
   cd backend
   npm install
   npm start
   ```

2. **Frontend**:
   ```
   cd frontend
   # If you have serve installed globally
   serve -s .
   # Or use any static file server
   ```

## Troubleshooting

1. **CORS Issues**:
   - If you encounter CORS errors, ensure your backend has proper CORS configuration
   - Check that the frontend is using the correct backend URL

2. **MongoDB Connection Issues**:
   - Verify your connection string is correct
   - Ensure your IP is whitelisted in MongoDB Atlas
   - Check that your database user has correct permissions

3. **Deployment Failures**:
   - Check the deployment logs in Render/Netlify
   - Ensure all dependencies are properly listed in package.json
   - Verify environment variables are correctly set