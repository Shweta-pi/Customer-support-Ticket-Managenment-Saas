# Customer Support & Ticket Management SaaS

A multi-tenant customer support platform built using the MERN stack to help organizations manage customer queries, streamline support operations, and improve communication between customers and support agents.

The platform provides a centralized workspace where organizations can create and manage support tickets, assign tickets to agents, track issue resolution, and monitor customer support performance.

**Project Status:** 🚧 In Development

---

## Overview

Managing customer complaints and support requests through emails or spreadsheets can become difficult as an organization grows.

This project aims to solve that problem by providing a centralized ticket management system where customers can raise support requests, agents can manage assigned tickets, and administrators can monitor overall support activities.

The application follows a multi-tenant architecture, allowing multiple organizations to use the platform while keeping their data isolated from one another.

## Key Objectives

- Centralize customer support requests through a ticket management system.
- Simplify communication between customers and support agents.
- Provide organization-based data isolation.
- Improve ticket tracking and resolution workflows.
- Enable administrators to monitor agent performance and support activities.

## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- RESTful APIs

### Database
- MongoDB
- Mongoose ODM

### Authentication & Security
- JSON Web Tokens (JWT)
- bcrypt for password hashing
- Role-Based Access Control (RBAC)
- Organization-based data isolation

### Real-Time Communication
- Socket.IO

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- npm

---

## Core Features

### 1. User Authentication and Authorization
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Role-based access control.
- Protected API routes.

### 2. Multi-Tenant Organization Management
- Support multiple organizations on a single platform.
- Organization registration and workspace management.
- Isolate organization-specific users, tickets, and messages.
- Restrict access to data based on organization membership.

### 3. Ticket Management
- Create and submit support tickets.
- View and manage tickets.
- Assign tickets to support agents.
- Set ticket priority: Low, Medium, and High.
- Track ticket status: Open, In Progress, Resolved, and Closed.
- Update ticket details and manage ticket lifecycle.

### 4. Role-Based User Management

The platform will support three primary roles:

**Customer**
- Create support tickets.
- View personal support requests.
- Track ticket progress.
- Communicate with assigned support agents.
- Submit feedback and ratings.

**Support Agent**
- View assigned tickets.
- Respond to customer queries.
- Update ticket status.
- Manage ticket resolution.
- View relevant support activities.

**Administrator**
- Manage organization users.
- Add and manage support agents.
- View and assign tickets.
- Monitor ticket status and priority.
- Access dashboards and performance reports.

### 5. Real-Time Communication
- Enable customer-agent conversations.
- Provide real-time message updates using Socket.IO.
- Maintain communication within individual support tickets.
- Notify relevant users about new messages and updates.

### 6. Dashboard and Analytics
- Display total tickets.
- Track open, pending, resolved, and closed tickets.
- Monitor agent performance.
- Analyze ticket resolution trends.
- Provide organization-level support statistics.

### 7. Customer Feedback
- Allow customers to rate resolved support requests.
- Collect feedback about support experiences.
- Help administrators evaluate customer satisfaction.

---

## System Architecture

The application follows a client-server architecture using the MERN stack.

```text
                 CUSTOMER SUPPORT SAAS
                          |
             +------------+------------+
             |                         |
        React Frontend            User Interface
             |
          HTTP / REST API
             |
       Node.js + Express.js
             |
       +-----+----------+
       |                |
   Controllers       Middleware
       |                |
       +-------+--------+
               |
          Mongoose ODM
               |
           MongoDB
               |
       Application Data
```

**Architecture responsibilities:**

- React.js: Handles the user interface and client-side interactions.
- Node.js: Provides the JavaScript runtime for backend execution.
- Express.js: Handles API routing, middleware, and HTTP requests.
- Controllers: Contain request-handling and business logic.
- Mongoose: Defines data models and manages MongoDB interactions.
- MongoDB: Stores application data.

Socket.IO will provide real-time communication between connected clients and the backend.

---

## Database Design

The planned MongoDB database will contain the following collections:

| Collection | Purpose |
|---|---|
| Organizations | Stores organization and workspace details |
| Users | Stores customer, agent, and admin accounts |
| Tickets | Stores support ticket information |
| Messages | Stores ticket conversations |
| Feedback | Stores customer ratings and feedback |

### Example Ticket Document

```json
{
  "title": "Unable to login",
  "description": "Cannot access my account",
  "priority": "high",
  "status": "open",
  "organizationId": "organization_id",
  "createdBy": "user_id",
  "assignedTo": "agent_id"
}
```

*This is an illustrative document structure. The actual Mongoose schema will be developed during database integration.*

---

## Project Structure

The backend follows a modular architecture with separate routes, controllers, models, and middleware.

```text
customer-support-saas/
│
├── backend/
│   │
│   ├── controllers/
│   │   ├── ticketController.js
│   │   ├── userController.js
│   │   └── organizationController.js
│   │
│   ├── models/
│   │   ├── Ticket.js
│   │   ├── User.js
│   │   ├── Organization.js
│   │   ├── Message.js
│   │   └── Feedback.js
│   │
│   ├── routes/
│   │   ├── ticketRoutes.js
│   │   ├── userRoutes.js
│   │   ├── organizationRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   └── (React application - planned)
│
└── README.md
```

*The structure above represents the planned project organization. Additional files and folders will be added during development.*

---

## API Documentation

The following endpoints represent the planned API design.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current user details |

### Ticket APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets` | Retrieve tickets |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/:id` | Retrieve a specific ticket |
| PATCH | `/api/tickets/:id` | Update ticket details |
| DELETE | `/api/tickets/:id` | Delete a ticket |

### Organization APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/organizations` | Create an organization |
| GET | `/api/organizations` | Retrieve organization details |
| PATCH | `/api/organizations/:id` | Update organization details |

### User Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Retrieve users |
| GET | `/api/users/:id` | Retrieve a specific user |
| PATCH | `/api/users/:id` | Update user details |

### Message APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tickets/:id/messages` | Retrieve ticket messages |
| POST | `/api/tickets/:id/messages` | Send a ticket message |

*These are planned endpoints, not a claim that all APIs are currently implemented.*

---

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB
- Git
- Postman

### Backend Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd customer-support-saas
```

**3. Navigate to the backend**

```bash
cd backend
```

**4. Install dependencies**

```bash
npm install
```

**5. Start the backend server**

```bash
node server.js
```

The backend server currently runs at:

```text
http://localhost:8000
```

**Note:** MongoDB connection and frontend setup will be added in subsequent development phases.

---

## Current Development Progress

- [x] Node.js project initialization.
- [x] Express.js server configuration.
- [x] JSON request parsing middleware.
- [x] Custom Express middleware.
- [x] Ticket routes and controllers.
- [x] Ticket creation endpoint.
- [x] Ticket retrieval endpoint.
- [x] Basic request validation.
- [x] HTTP status code handling.
- [ ] MongoDB database integration.
- [ ] Mongoose models and schemas.
- [ ] User authentication and authorization.
- [ ] Organization and multi-tenant management.
- [ ] Ticket assignment and status management.
- [ ] React frontend development.
- [ ] Real-time messaging using Socket.IO.
- [ ] Dashboard and analytics.
- [ ] Testing and deployment.

---

## Future Enhancements

- Email notifications for ticket updates.
- Advanced ticket filtering and searching.
- Agent availability and workload management.
- Ticket activity history.
- Improved reporting and analytics.
- Responsive user interface.
- Application deployment and production optimization.

---

## Learning Outcomes

This project is being developed to gain practical experience in:

- Full-stack web application development using the MERN stack.
- RESTful API design and backend development.
- Modular architecture and separation of concerns.
- MongoDB database design and Mongoose ODM.
- Authentication and role-based authorization.
- Multi-tenant application architecture.
- Real-time communication using WebSockets and Socket.IO.
- API testing, debugging, and application security.

---

## Author

**Shweta Singh**

MCA | Aspiring Software Developer

- GitHub: [Shweta-pi](https://github.com/Shweta-pi)
- LinkedIn: [Shweta Singh](https://www.linkedin.com/in/shweta-singh-6557532ab/)

---

*This project is actively under development. Features and documentation will be updated as development progresses.*
