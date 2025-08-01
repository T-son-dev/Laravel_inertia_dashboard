<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class ModuleServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        // Register module services here
        $this->app->singleton(\App\Services\UserService::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        // Load module routes if they exist
        $this->loadModuleRoutes();
    }

    /**
     * Load module routes from modules directory
     */
    protected function loadModuleRoutes(): void
    {
        $modulesPath = app_path('Modules');
        
        if (is_dir($modulesPath)) {
            foreach (glob($modulesPath . '/*/routes.php') as $routeFile) {
                require $routeFile;
            }
        }
    }
}