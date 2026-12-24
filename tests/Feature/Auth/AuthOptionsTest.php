<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Bootstrap\LoadConfiguration;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\URL;
use Inertia\Testing\AssertableInertia;
use Laravel\Fortify\Features;
use Tests\TestCase;

/**
 * The options in config/access.php and config/fortify.php that can be changed
 * with the .env file.
 */
class AuthOptionsTest extends TestCase
{
    use RefreshDatabase;

    public function createApplication(): Application
    {
        /** @var Application $app */
        $app = require Application::inferBasePath().'/bootstrap/app.php';

        // The routes depend on these options, so set them before the application boots.
        $app->afterBootstrapping(LoadConfiguration::class, fn (Application $app) => $app->make('config')->set([
            'access.require_verified_email' => true,
            'fortify.features' => array_values(array_diff(config('fortify.features'), [Features::registration()])),
        ]));

        $app->make(Kernel::class)->bootstrap();

        return $app;
    }

    public function test_registration_can_be_disabled(): void
    {
        $this->get('/register')->assertNotFound();
        $this->post('/register', [])->assertNotFound();

        foreach (['/', '/login'] as $url) {
            $this->get($url)->assertInertia(fn (AssertableInertia $page) => $page->where('canRegister', false));
        }
    }

    public function test_a_verified_email_address_can_be_required(): void
    {
        $user = User::factory()->unverified()->withRole('member')->create();

        $this->actingAs($user)->get('/dashboard')->assertRedirect('/email/verify');
        $this->get('/email/verify')->assertInertia(fn (AssertableInertia $page) => $page->component('Auth/VerifyEmail'));

        $this->get(URL::signedRoute('verification.verify', ['id' => $user->id, 'hash' => sha1($user->email)]));

        $this->assertTrue($user->refresh()->hasVerifiedEmail());
        $this->get('/dashboard')->assertOk();
    }
}
