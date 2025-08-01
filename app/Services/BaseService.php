<?php

namespace App\Services;

abstract class BaseService
{
    /**
     * Handle service operations with error handling
     */
    protected function executeOperation(callable $operation)
    {
        try {
            return $operation();
        } catch (\Exception $e) {
            \Log::error('Service operation failed: ' . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Validate required parameters
     */
    protected function validateRequired(array $data, array $required): void
    {
        foreach ($required as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                throw new \InvalidArgumentException("Field '{$field}' is required");
            }
        }
    }
}