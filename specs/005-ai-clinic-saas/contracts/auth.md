# Auth API Contracts

## POST /api/auth/register
- **Description**: Registers a new user.
- **Request Body**: { name, email, password, role, subscriptionPlan }
- **Response**: { success: true, user: { name, email, role, subscriptionPlan } }

## POST /api/auth/login
- **Description**: Logs in a user.
- **Request Body**: { email, password }
- **Response**: { success: true, token: String, user: { name, email, role, subscriptionPlan } }
