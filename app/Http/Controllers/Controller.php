<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

abstract class Controller
{
    /**
     * Page sizes that may be requested by the client.
     */
    protected const PER_PAGE_OPTIONS = [10, 25, 50, 100];

    /**
     * Read a query string value, ignoring malformed input such as "?search[]=x".
     */
    protected function queryValue(Request $request, string $key): string
    {
        $value = $request->query($key);

        return is_string($value) ? trim($value) : '';
    }

    protected function perPage(Request $request): int
    {
        $perPage = (int) $this->queryValue($request, 'per_page');

        return in_array($perPage, self::PER_PAGE_OPTIONS, true) ? $perPage : self::PER_PAGE_OPTIONS[0];
    }
}
