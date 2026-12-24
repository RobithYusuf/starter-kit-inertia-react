<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class SessionManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config(['session.driver' => 'database']);
    }

    public function test_only_own_sessions_are_listed_without_their_id(): void
    {
        $user = $this->member();
        $this->createSession('own-session', $user);
        $this->createSession('other-session', $this->member());

        $this->actingAs($user)->get('/sessions')
            ->assertDontSee('own-session')
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Dashboard/Sessions')
                ->where('supported', true)
                ->has('sessions', 1)
                ->where('sessions.0.id', hash('sha256', 'own-session'))
                ->where('sessions.0.browser', 'Firefox')
                ->where('sessions.0.platform', 'Linux')
                ->where('sessions.0.is_current_device', false));
    }

    public function test_a_session_can_be_revoked(): void
    {
        $user = $this->member();
        $token = $user->getRememberToken();
        $this->createSession('own-session', $user);

        $this->actingAs($user)->delete('/sessions/'.hash('sha256', 'own-session'))->assertSessionHas('success');

        $this->assertDatabaseMissing('sessions', ['id' => 'own-session']);
        $this->assertNotSame($token, $user->fresh()->getRememberToken(), '"Remember me" would log the device in again.');
    }

    public function test_sessions_of_someone_else_cannot_be_revoked(): void
    {
        $this->createSession('other-session', $this->member());

        $this->actingAs($this->member())->delete('/sessions/'.hash('sha256', 'other-session'));

        $this->assertDatabaseHas('sessions', ['id' => 'other-session']);
    }

    public function test_the_password_is_required_to_revoke_all_other_sessions(): void
    {
        $user = $this->member();
        $this->createSession('first', $user);
        $this->createSession('second', $user);

        $this->actingAs($user)->delete('/sessions', ['password' => 'wrong'])->assertSessionHasErrors('password');
        $this->assertDatabaseHas('sessions', ['id' => 'first']);

        $this->delete('/sessions', ['password' => 'password'])->assertSessionHasNoErrors();
        $this->assertDatabaseMissing('sessions', ['id' => 'first']);
        $this->assertDatabaseMissing('sessions', ['id' => 'second']);

        $this->get('/sessions')->assertOk();
    }

    private function createSession(string $id, User $user): void
    {
        DB::table('sessions')->insert([
            'id' => $id,
            'user_id' => $user->id,
            'ip_address' => '127.0.0.1',
            'user_agent' => 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0',
            'payload' => '',
            'last_activity' => now()->unix(),
        ]);
    }
}
