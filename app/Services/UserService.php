<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserService extends BaseService
{
    /**
     * Create a new user
     */
    public function createUser(array $data): User
    {
        $this->validateRequired($data, ['name', 'email', 'password']);

        return $this->executeOperation(function () use ($data) {
            return User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => Hash::make($data['password']),
                'role' => $data['role'] ?? 'user',
            ]);
        });
    }

    /**
     * Update user information
     */
    public function updateUser(User $user, array $data): User
    {
        return $this->executeOperation(function () use ($user, $data) {
            $user->update(array_filter([
                'name' => $data['name'] ?? null,
                'email' => $data['email'] ?? null,
                'role' => $data['role'] ?? null,
            ]));

            return $user->fresh();
        });
    }

    /**
     * Get user statistics
     */
    public function getUserStats(): array
    {
        return $this->executeOperation(function () {
            return [
                'total_users' => User::count(),
                'admin_users' => User::where('role', 'admin')->count(),
                'regular_users' => User::where('role', 'user')->count(),
                'recent_users' => User::where('created_at', '>=', now()->subDays(30))->count(),
            ];
        });
    }

    /**
     * Change user role
     */
    public function changeUserRole(User $user, string $role): User
    {
        if (!in_array($role, ['admin', 'user'])) {
            throw new \InvalidArgumentException('Invalid role specified');
        }

        return $this->executeOperation(function () use ($user, $role) {
            $user->update(['role' => $role]);
            return $user->fresh();
        });
    }
}