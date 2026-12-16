# Developer Universe 3D Portfolio | Backend

### Full-Stack Backend and REST API System

The backend of **Developer Universe** is a modular, server-side application designed to manage portfolio content, user information, authentication, administrative operations, contact messages, file uploads, and communication between the frontend and database.

Built with **Node.js and Express.js**, the backend provides a structured RESTful API architecture and connects to **Microsoft SQL Server** for persistent data storage. It follows a layered architecture with separate routes, controllers, services, repositories, middleware, models, and validation modules to maintain clean code, scalability, and separation of concerns.

The system also incorporates authentication and authorization mechanisms, password hashing, request validation, rate limiting, email integration, API documentation, and an AI assistant integration architecture.

### Key Features

- **RESTful API Development:** Provides API endpoints for communication between the frontend and backend.
- **Admin Authentication:** Supports secure administrator login and protected administrative operations.
- **User Authentication:** Implements a separate authentication flow for regular users.
- **JWT Authentication:** Uses JSON Web Tokens for authentication-related operations.
- **Password Security:** Uses Bcrypt for password hashing.
- **Role-Based Access Control:** Separates administrative and regular-user access.
- **Profile Management:** Provides backend functionality to manage developer profile information.
- **Skills Management:** Supports storing and managing technical skills.
- **Project Management:** Handles project information, descriptions, GitHub links, live URLs, videos, thumbnails, and gallery images.
- **Education Management:** Provides functionality for managing academic information.
- **Achievements Management:** Handles achievement records and related content.
- **Contact Message Management:** Stores visitor messages and supports message status management.
- **Email Integration:** Uses Nodemailer for SMTP-based email notifications and administrative replies.
- **CV Management:** Supports resume upload and download functionality.
- **File Upload Handling:** Uses Multer to process uploaded files.
- **Analytics Module:** Provides backend functionality for website analytics.
- **AI Assistant Integration:** Includes a dedicated AI configuration, controller, service, and repository architecture for AI-powered functionality.
- **Input Validation:** Uses Zod schemas to validate incoming request data.
- **Rate Limiting:** Restricts excessive requests to help protect API endpoints.
- **Security Middleware:** Uses Helmet, CORS, Cookie Parser, and CSRF-related protection.
- **API Documentation:** Integrates Swagger UI for interactive API documentation.
- **Error Handling:** Uses centralized error-handling middleware and reusable asynchronous request handlers.
- **Database Management:** Uses SQL scripts for database creation, schema setup, and initial data insertion.
- **Automated Testing:** Includes backend API and rate-limiting tests using Node.js's built-in test runner.

### Technology Stack

**Backend Development:**
- Node.js
- Express.js
- JavaScript (ES6+)

**Database Technologies:**
- Microsoft SQL Server
- SQL
- `mssql` Node.js Driver

**Authentication and Security:**
- JSON Web Tokens (JWT)
- Bcrypt
- Cookie Parser
- Helmet
- CORS
- Express Rate Limit
- CSRF-Related Protection
- Zod Validation

**API Development and Documentation:**
- RESTful APIs
- Swagger JSDoc
- Swagger UI Express
- Express Middleware

**File and Email Management:**
- Multer
- Nodemailer
- SMTP Integration

**Development and Testing Tools:**
- Visual Studio Code
- npm
- Git
- GitHub
- Postman
- Node.js Test Runner
- SQL Server Management Studio (SSMS)

### Backend Architecture

The backend follows a modular, layered architecture.

- **Config:** Manages database, environment, AI, email, and Swagger configurations.
- **Routes:** Defines API endpoints and connects requests to controllers.
- **Controllers:** Handles incoming HTTP requests and prepares responses.
- **Services:** Implements application business logic.
- **Repositories:** Handles database queries and data access operations.
- **Models:** Provides data mapping and project-related model structures.
- **Middleware:** Manages authentication, authorization, file uploads, rate limiting, auditing, and error handling.
- **Validators:** Defines validation rules for incoming data.
- **Utils:** Contains reusable helper functions and utilities.
- **Database:** Contains SQL scripts for database creation, schema definition, and initial data.
- **Tests:** Contains automated API and rate-limiting test cases.

### Database Structure

**Database Name:** `DeveloperUniverseDB`

The database includes modules for managing:

- Admins
- Users
- Profile
- Skills
- Projects
- Education
- Achievements
- Contact Messages

The backend uses a repository-based data access approach to communicate with Microsoft SQL Server and perform database operations.

### API Documentation

The backend integrates Swagger for API documentation and endpoint exploration.

### Project Objective

To develop a secure, modular, and maintainable backend system that powers an interactive portfolio application through RESTful APIs, relational database management, authentication, content management, file handling, email communication, and AI integration architecture.

**Project Type:** Backend Web Application  
**Architecture:** Modular Layered Architecture  
**Runtime Environment:** Node.js  
**Backend Framework:** Express.js  
**Database:** Microsoft SQL Server  
**API Style:** RESTful API  
**Primary Focus:** Backend Engineering, Database Management, API Development, Authentication, Security, and Server-Side Application Architecture
