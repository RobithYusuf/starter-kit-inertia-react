import Logo from '@/Components/Shared/Logo';

export default function AuthLayout({ children }) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <Logo size="lg" className="mb-8" />

            <div className="w-full max-w-md rounded-xl border border-gray-200 bg-surface p-6 shadow-sm sm:p-8">
                {children}
            </div>
        </main>
    );
}
