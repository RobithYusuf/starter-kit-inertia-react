<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia;
use RuntimeException;
use Tests\TestCase;

class ErrorPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_unknown_pages_show_the_error_page(): void
    {
        $this->get('/unknown')
            ->assertNotFound()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Error')
                ->where('status', 404)
                ->where('app.name', config('app.name')));
    }

    public function test_forbidden_pages_show_the_error_page(): void
    {
        $this->actingAs($this->member())->get('/admin/users')
            ->assertForbidden()
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Error')->where('status', 403));
    }

    public function test_details_of_server_errors_are_hidden_on_production(): void
    {
        Route::get('/broken', fn () => throw new RuntimeException('Secret details'))->middleware('web');

        config(['app.debug' => false]);

        $this->get('/broken')
            ->assertInternalServerError()
            ->assertDontSee('Secret details')
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Error')->where('status', 500));
    }

    public function test_an_expired_page_can_be_submitted_again(): void
    {
        Route::post('/expired', fn () => throw new TokenMismatchException)->middleware('web');

        $this->from('/login')->post('/expired')->assertRedirect('/login')->assertSessionHas('error');
    }

    public function test_responses_have_security_headers(): void
    {
        $this->get('/')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeaderMissing('Strict-Transport-Security');
    }
}
