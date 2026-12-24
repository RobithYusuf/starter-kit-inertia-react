import { useState } from 'react';
import {
    Button,
    Callout,
    CircularProgress,
    Progress,
    Skeleton,
    SkeletonCard,
    SkeletonList,
    Spinner,
} from '@/Components/UI';
import { useAlert } from '@/Hooks';
import Example from './Example';

export default function Feedback() {
    const [progress, setProgress] = useState(65);
    const { success, error, warning, info } = useAlert();

    return (
        <>
            <Example
                title="Notifications"
                description="Use the useAlert() hook, or redirect()->with('success', '...')."
            >
                <div className="flex flex-wrap gap-3">
                    <Button variant="secondary" onClick={() => success('Your changes have been saved.')}>
                        Success
                    </Button>
                    <Button variant="secondary" onClick={() => error('Something went wrong.')}>
                        Error
                    </Button>
                    <Button variant="secondary" onClick={() => warning('Your session is about to expire.')}>
                        Warning
                    </Button>
                    <Button variant="secondary" onClick={() => info('A new version is available.')}>
                        Info
                    </Button>
                </div>
            </Example>

            <Example title="Callout">
                <div className="grid gap-4 md:grid-cols-2">
                    <Callout variant="info">Something that is good to know.</Callout>
                    <Callout variant="success">Everything went well.</Callout>
                    <Callout variant="warning" title="With a title">
                        Something that needs attention.
                    </Callout>
                    <Callout variant="danger" title="With a title">
                        Something that cannot be undone.
                    </Callout>
                </div>
            </Example>

            <Example title="Spinner">
                <div className="flex flex-wrap items-center gap-6">
                    {['xs', 'sm', 'md', 'lg', 'xl'].map((size) => (
                        <Spinner key={size} size={size} />
                    ))}
                    <Spinner showLabel label="Loading data..." />
                </div>
            </Example>

            <Example title="Progress">
                <div className="max-w-xl space-y-6">
                    <Progress value={25} showLabel />
                    <Progress value={50} color="success" showLabel labelPosition="top" label="Uploading" />
                    <Progress value={75} color="warning" size="xl" showLabel labelPosition="inside" striped animated />
                    <div className="flex items-center gap-4">
                        <Button size="sm" variant="secondary" onClick={() => setProgress(Math.max(0, progress - 10))}>
                            -10
                        </Button>
                        <Progress value={progress} showLabel />
                        <Button size="sm" variant="secondary" onClick={() => setProgress(Math.min(100, progress + 10))}>
                            +10
                        </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-8">
                        <CircularProgress value={25} size="sm" />
                        <CircularProgress value={50} color="success" />
                        <CircularProgress value={75} size="lg" color="warning" />
                        <CircularProgress value={progress} size="xl" color="info" />
                    </div>
                </div>
            </Example>

            <Example title="Skeleton">
                <div className="grid gap-8 md:grid-cols-3">
                    <Skeleton lines={4} />
                    <SkeletonCard />
                    <SkeletonList items={3} />
                </div>
            </Example>
        </>
    );
}
