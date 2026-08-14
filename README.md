# 🏡 StayFinder

StayFinder is a full-stack web application that allows users to discover, explore, and manage property listings for their stays. The platform provides an interactive and user-friendly experience for travelers and property owners, with features such as user authentication, property management, reviews and ratings, and location-based exploration using interactive maps.

## 🚀 Features

* 🔐 **User Authentication** – Secure user registration and login functionality.
* 🏠 **Property Listings** – Users can create, view, edit, and delete property listings.
* 🔍 **Explore Properties** – Browse available properties and view detailed information.
* 📍 **Interactive Maps** – View property locations using Mapbox integration.
* ⭐ **Reviews & Ratings** – Users can add and manage reviews for properties.
* 👤 **User Management** – Listings and reviews are associated with authenticated users.
* 📱 **Responsive Design** – User-friendly interface across different screen sizes.
* 🛡️ **Authorization** – Restricts certain actions to authorized users.
* 💾 **Database Integration** – Stores users, listings, and reviews using MongoDB.

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* EJS / EJS Templates
* Bootstrap

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### APIs & Services

* Mapbox – Interactive maps and location visualization
* Cloudinary – Image storage and management

### Tools

* Git & GitHub
* Postman
* MongoDB Atlas
* Render

## 📂 Project Structure

```text
StayFinder/
│
├── controllers/        # Application/business logic
├── models/             # MongoDB/Mongoose models
├── routes/             # Application routes
├── views/              # EJS templates
├── public/             # CSS, JavaScript and static files
├── utils/              # Utility functions
├── middleware.js       # Authentication and authorization middleware
├── app.js              # Main application entry point
├── package.json        # Project dependencies and scripts
└── README.md           # Project documentation
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Pranav29292/StayFinder.git
```

### 2. Navigate to the project directory

```bash
cd StayFinder
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add the required environment variables.

```env
ATLASDB_URL=your_mongodb_connection_string
MAP_TOKEN=your_mapbox_access_token
SECRET=your_session_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret
```

> **Note:** Never commit your `.env` file or expose your API keys and secrets publicly.

### 5. Start the application

For development:

```bash
npm start
```

or, if using nodemon:

```bash
nodemon app.js
```

The application will run locally at:

```text
http://localhost:8080
```

## 🔄 Application Workflow

```text
User
 │
 ▼
Register / Login
 │
 ▼
Explore Properties
 │
 ├── View Property Details
 │
 ├── View Location on Map
 │
 ├── Add Review
 │
 └── Create / Manage Listing
 │
 ▼
MongoDB Database
```

## 📸 Key Functionalities

### 🏠 Property Management

Authenticated users can create new property listings by providing information such as:

* Property title
* Description
* Location
* Price
* Country
* Images
* Property category

Users can also update or delete their own listings.

### 📍 Location & Maps

StayFinder integrates **Mapbox** to provide interactive maps and display the geographical location of properties, making it easier for users to explore listings based on location.

### ⭐ Reviews

Users can submit reviews and ratings for properties. Reviews are associated with the respective property and user.

### 🔐 Authentication & Authorization

The application includes authentication and authorization functionality to ensure that:

* Users must be logged in to perform protected actions.
* Users can manage their own listings.
* Unauthorized users cannot modify other users' content.

## 🗄️ Database

StayFinder uses **MongoDB** as its database with **Mongoose** for data modeling.

The application manages data related to:

* Users
* Listings
* Reviews

MongoDB Atlas can be used to host the production database.

## 🌐 Deployment

The application can be deployed using platforms such as **Render** for hosting the application and **MongoDB Atlas** for the production database.

Before deployment, make sure all required environment variables are configured in the hosting platform.

## 🔒 Environment Variables

The following values should be kept private:

* MongoDB connection string
* Mapbox access token
* Cloudinary credentials
* Session secret
* Other API keys and secrets

Make sure `.env` is included in `.gitignore`.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

* Full-stack web development
* Building RESTful web applications
* Node.js and Express.js
* MongoDB and Mongoose
* Authentication and authorization
* CRUD operations
* API integration
* Mapbox integration
* Image handling
* Git and GitHub
* Application deployment
* Debugging and troubleshooting

## 🔮 Future Improvements

Some features that can be added in future versions include:

* 💳 Online booking and payment integration
* 📅 Property availability calendar
* ❤️ Wishlist functionality
* 🔎 Advanced search and filtering
* 🔔 Booking notifications
* 📧 Email notifications
* 👤 User profile management
* 📊 Owner dashboard and analytics

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/new-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add new feature"
```

5. Push the branch.

```bash
git push origin feature/new-feature
```

6. Open a Pull Request.

## 👨‍💻 Author

**Pranav Karande**

* GitHub: [Pranav29292](https://github.com/Pranav29292)
* LinkedIn: [Pranav Karande](https://www.linkedin.com/in/pranav-karande-325725324/)

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub!

---

**StayFinder — Discover your next stay, anywhere. 🏡**
