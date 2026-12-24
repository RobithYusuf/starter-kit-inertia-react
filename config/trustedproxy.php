<?php

return [

    /*
     * Reverse proxies / load balancers that may set the X-Forwarded-* headers.
     * Use a comma separated list of IP addresses or CIDR ranges, or "*" when
     * the application can only be reached through the proxy.
     */
    'proxies' => env('TRUSTED_PROXIES'),

];
