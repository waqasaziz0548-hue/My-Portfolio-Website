
import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.3',

        info: {
            title: 'Developer Universe API',
            version: '1.0.0',
            description:
                'API documentation for Developer Universe, including public endpoints, normal User authentication, and Admin operations.',
        },

        servers: [
            {
                url: 'http://localhost:5000/api/v1',
                description: 'Local development server',
            },
        ],

        tags: [
            { name: 'Health', description: 'API and database health' },
            { name: 'User Authentication', description: 'Normal user registration and authentication' },
            { name: 'User Profile', description: 'Normal user profile management' },
            { name: 'Admin Authentication', description: 'Administrator authentication' },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT Bearer token, if supplied by the authentication flow.',
                },
                userCsrf: {
                    type: 'apiKey',
                    in: 'header',
                    name: 'X-CSRF-Token',
                    description: 'Use the userCsrfToken value returned by login or registration.',
                },
            },

            schemas: {
                UserRegistration: {
                    type: 'object',
                    required: ['fullName', 'email', 'password'],
                    properties: {
                        fullName: {
                            type: 'string',
                            example: 'Test User',
                            minLength: 2,
                            maxLength: 100,
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'testuser2026@example.com',
                        },
                        password: {
                            type: 'string',
                            format: 'password',
                            example: 'StrongPass123',
                            minLength: 10,
                            description: 'Must contain at least one letter and one digit.',
                        },
                    },
                },

                UserLogin: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'testuser2026@example.com',
                        },
                        password: {
                            type: 'string',
                            format: 'password',
                            example: 'StrongPass123',
                        },
                    },
                },

                UserProfileUpdate: {
                    type: 'object',
                    properties: {
                        fullName: {
                            type: 'string',
                            example: 'Updated Test User',
                        },
                        phone: {
                            type: 'string',
                            nullable: true,
                            example: '+923001234567',
                        },
                        bio: {
                            type: 'string',
                            nullable: true,
                            example: 'Software Engineering student.',
                        },
                    },
                },

                ChangePassword: {
                    type: 'object',
                    required: ['currentPassword', 'newPassword'],
                    properties: {
                        currentPassword: {
                            type: 'string',
                            format: 'password',
                            example: 'StrongPass123',
                        },
                        newPassword: {
                            type: 'string',
                            format: 'password',
                            example: 'NewStrongPass456',
                        },
                    },
                },

                ApiResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string', example: 'Operation completed successfully' },
                        data: { type: 'object', nullable: true },
                    },
                },
            },
        },

        paths: {
            '/health': {
                get: {
                    tags: ['Health'],
                    summary: 'Check API and database health',
                    responses: {
                        200: {
                            description: 'API and database are healthy',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/ApiResponse' },
                                },
                            },
                        },
                        503: { description: 'Database unavailable' },
                    },
                },
            },

            '/user/auth/register': {
                post: {
                    tags: ['User Authentication'],
                    summary: 'Register a new normal user',
                    description: 'Creates a user account and starts a user session.',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserRegistration' },
                            },
                        },
                    },
                    responses: {
                        201: { description: 'Account created successfully' },
                        200: { description: 'Account created successfully' },
                        409: { description: 'Email already registered' },
                        422: { description: 'Validation error' },
                        429: { description: 'Too many registration attempts' },
                    },
                },
            },

            '/user/auth/login': {
                post: {
                    tags: ['User Authentication'],
                    summary: 'Login as a normal user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserLogin' },
                            },
                        },
                    },
                    responses: {
                        200: { description: 'Logged in successfully. User session cookies are set.' },
                        401: { description: 'Invalid email or password' },
                        429: { description: 'Too many login attempts or account temporarily locked' },
                    },
                },
            },

            '/user/auth/me': {
                get: {
                    tags: ['User Authentication'],
                    summary: 'Get the currently authenticated user',
                    description: 'Requires a valid user session cookie.',
                    responses: {
                        200: { description: 'Authenticated user details' },
                        401: { description: 'User authentication required' },
                    },
                },
            },

            '/user/auth/logout': {
                post: {
                    tags: ['User Authentication'],
                    summary: 'Logout the current user',
                    description: 'Requires a user session and CSRF token.',
                    security: [{ userCsrf: [] }],
                    responses: {
                        200: { description: 'Logged out successfully' },
                        401: { description: 'User authentication required' },
                        403: { description: 'Invalid or missing CSRF token' },
                    },
                },
            },

            '/user/profile': {
                put: {
                    tags: ['User Profile'],
                    summary: 'Update the current user profile',
                    description: 'Updates only the authenticated user profile.',
                    security: [{ userCsrf: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserProfileUpdate' },
                            },
                        },
                    },
                    responses: {
                        200: { description: 'Profile updated successfully' },
                        401: { description: 'User authentication required' },
                        403: { description: 'Invalid or missing CSRF token' },
                        422: { description: 'Validation error' },
                    },
                },
            },

            '/user/auth/change-password': {
                post: {
                    tags: ['User Profile'],
                    summary: 'Change the current user password',
                    security: [{ userCsrf: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/ChangePassword' },
                            },
                        },
                    },
                    responses: {
                        200: { description: 'Password changed successfully' },
                        400: { description: 'Current password incorrect or new password invalid' },
                        401: { description: 'User authentication required' },
                        403: { description: 'Invalid or missing CSRF token' },
                    },
                },
            },

            '/auth/login': {
                post: {
                    tags: ['Admin Authentication'],
                    summary: 'Admin login',
                    description: 'Administrator login. This is separate from normal user login.',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserLogin' },
                            },
                        },
                    },
                    responses: {
                        200: { description: 'Admin logged in successfully' },
                        401: { description: 'Invalid credentials' },
                    },
                },
            },
        },
    },

    apis: [],
};

export const swaggerSpec = swaggerJsdoc(options);
