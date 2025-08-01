# SaaS Dashboard - Laravel + Inertia.js + React

A modern SaaS dashboard built with Laravel 10, Inertia.js, and React with role-based authentication and modular architecture.

## Features

### ✅ Completed Features

- **Authentication System**: Laravel Breeze with Inertia.js and React
- **Role-Based Access Control**: Admin and User roles with middleware protection
- **Dashboard Views**: Separate dashboards for Admin and User roles
- **Modular Architecture**: Service-based structure for easy expansion
- **Modern UI**: Tailwind CSS with responsive design

### 🎯 Current Implementation

#### Authentication & Roles
- User model with role field (admin/user)
- Role-based middleware (`admin`, `role:admin`)
- Helper methods: `isAdmin()`, `isUser()`

#### Dashboard Features
- **User Dashboard**: Profile stats, projects, tasks, activity feed
- **Admin Dashboard**: User metrics, revenue stats, system health, user management
- Role-specific navigation and content

#### Modular Structure
- Service layer architecture (`BaseService`, `UserService`)
- Module service provider for future expansions
- Organized controller structure with Admin namespace

## Getting Started

### Prerequisites
- PHP 8.1+
- Composer
- Node.js & NPM
- MySQL/SQLite database

### Installation

1. **Clone and setup**
   ```bash
   cd saas-dashboard
   composer install
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Database Setup**
   ```bash
   # Configure your database in .env
   php artisan migrate
   ```

4. **Build Assets**
   ```bash
   npm run build
   # or for development
   npm run dev
   ```

5. **Serve Application**
   ```bash
   php artisan serve
   ```

### Creating Users with Roles

```php
// Create admin user
User::create([
    'name' => 'Admin User',
    'email' => 'admin@example.com',
    'password' => Hash::make('password'),
    'role' => 'admin'
]);

// Create regular user
User::create([
    'name' => 'Regular User',
    'email' => 'user@example.com',
    'password' => Hash::make('password'),
    'role' => 'user'
]);
```

## Architecture

### Service Layer
- `BaseService`: Common service functionality with error handling
- `UserService`: User management operations and statistics
- Services are registered in `ModuleServiceProvider`

### Middleware
- `AdminMiddleware`: Restricts access to admin users only
- `RoleMiddleware`: Flexible role-based access control

### Frontend Components
- `DashboardCard`: Reusable card component for metrics
- Role-specific dashboard layouts
- Responsive design with Tailwind CSS

## Future Expansion

The modular architecture supports easy addition of new features:

1. **New Modules**: Add to `app/Modules/` directory
2. **Services**: Extend `BaseService` for new functionality
3. **Middleware**: Custom role-based middleware
4. **Components**: Reusable React components

### Example Module Structure
```
app/Modules/
├── ProjectManagement/
│   ├── Controllers/
│   ├── Services/
│   ├── Models/
│   └── routes.php
└── Billing/
    ├── Controllers/
    ├── Services/
    └── routes.php
```

## Development Notes

- Built with Laravel 10 + Inertia.js + React
- Uses Laravel Breeze for authentication scaffolding
- Tailwind CSS for styling
- Service-based architecture for business logic
- Middleware-based role protection
- Ready for horizontal scaling with additional modules

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).