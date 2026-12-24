<?php

use Illuminate\Support\Facades\Schedule;

// Expired password reset tokens are useless, so do not keep them around.
Schedule::command('auth:clear-resets')->everyFifteenMinutes();
