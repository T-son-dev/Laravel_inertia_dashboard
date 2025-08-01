<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\UserService;
use Inertia\Inertia;

class AdminController extends Controller
{
    protected $userService;

    public function __construct(UserService $userService)
    {
        $this->middleware('admin');
        $this->userService = $userService;
    }

    public function index()
    {
        $stats = $this->userService->getUserStats();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
        ]);
    }

    public function users()
    {
        $users = \App\Models\User::paginate(10);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }
}