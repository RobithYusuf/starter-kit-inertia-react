import { Head, router } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleBadge from '@/Components/Dashboard/RoleBadge';
import PasswordForm from '@/Components/Profile/PasswordForm';
import ProfileForm from '@/Components/Profile/ProfileForm';
import TwoFactorCard from '@/Components/Profile/TwoFactorCard';
import { Avatar, Button, Callout, Card } from '@/Components/UI';
import { useAlert, usePermission } from '@/Hooks';
import { formatDate } from '@/Utils/formatters';

export default function EditProfile({ profile, twoFactor }) {
    const { user, can } = usePermission();
    const { success } = useAlert();
    const canEdit = can('profile.edit');

    const sendVerificationEmail = () =>
        router.post(
            route('verification.send'),
            {},
            { preserveScroll: true, onSuccess: () => success('The verification email has been sent.') },
        );

    return (
        <>
            <Head title="Profile" />
            <PageHeader
                title="Profile"
                description="Manage your account and how you log in."
                breadcrumbs={[{ label: 'Profile' }]}
            />

            <div className="space-y-6">
                <Card className="flex flex-wrap items-center gap-4 p-6">
                    <Avatar src={user.avatar} name={profile.name} size="xl" />
                    <div className="min-w-0">
                        <p className="truncate text-lg font-semibold text-gray-900">{profile.name}</p>
                        <p className="truncate text-sm text-gray-500">{profile.email}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                            <RoleBadge role={profile.role} />
                            Member since {formatDate(profile.member_since)}
                        </div>
                    </div>
                </Card>

                {!profile.email_verified && route().has('verification.send') && (
                    <Callout variant="warning" title="Your email address is not verified">
                        <p>Please open the link in the email that we sent you.</p>
                        <Button variant="secondary" size="sm" className="mt-3" onClick={sendVerificationEmail}>
                            Send the email again
                        </Button>
                    </Callout>
                )}

                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <ProfileForm profile={profile} disabled={!canEdit} />
                    <PasswordForm disabled={!canEdit} />
                </div>

                {twoFactor && <TwoFactorCard twoFactor={twoFactor} />}
            </div>
        </>
    );
}
