<?php

namespace App\Support;

/**
 * Minimal user agent parser, good enough to help users recognize a session.
 */
class UserAgent
{
    /**
     * Order matters: most browsers also mention the engines they imitate.
     */
    private const BROWSERS = [
        'Edge' => '/Edge|Edg(A|iOS)?\//i',
        'Opera' => '/Opera|OPR\//i',
        'Samsung Internet' => '/SamsungBrowser/i',
        'Firefox' => '/Firefox|FxiOS/i',
        'Chrome' => '/Chrome|CriOS/i',
        'Safari' => '/Safari/i',
    ];

    /**
     * Order matters: iOS claims to be "like Mac OS X", Android is a Linux.
     */
    private const PLATFORMS = [
        'iPadOS' => '/iPad/i',
        'iOS' => '/iPhone|iPod/i',
        'Android' => '/Android/i',
        'Windows' => '/Windows/i',
        'macOS' => '/Macintosh|Mac OS/i',
        'ChromeOS' => '/CrOS/i',
        'Linux' => '/Linux/i',
    ];

    public function __construct(private readonly string $userAgent) {}

    public function browser(): string
    {
        return $this->firstMatch(self::BROWSERS);
    }

    public function platform(): string
    {
        return $this->firstMatch(self::PLATFORMS);
    }

    /**
     * @return 'desktop'|'mobile'|'tablet'
     */
    public function deviceType(): string
    {
        $isAndroid = preg_match('/Android/i', $this->userAgent) === 1;
        $isMobile = preg_match('/Mobile|iPhone|iPod/i', $this->userAgent) === 1;

        return match (true) {
            preg_match('/iPad|Tablet/i', $this->userAgent) === 1, $isAndroid && ! $isMobile => 'tablet',
            $isMobile => 'mobile',
            default => 'desktop',
        };
    }

    /**
     * @param  array<string, string>  $patterns
     */
    private function firstMatch(array $patterns): string
    {
        foreach ($patterns as $name => $pattern) {
            if (preg_match($pattern, $this->userAgent) === 1) {
                return $name;
            }
        }

        return 'Unknown';
    }
}
