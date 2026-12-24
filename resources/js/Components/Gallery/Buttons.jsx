import { ArrowUpTrayIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import { Button } from '@/Components/UI';
import Example from './Example';

export default function Buttons() {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!isLoading) return;

        const timer = setTimeout(() => setIsLoading(false), 2000);

        return () => clearTimeout(timer);
    }, [isLoading]);

    return (
        <>
            <Example title="Variants">
                <div className="flex flex-wrap gap-3">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
            </Example>

            <Example title="Sizes">
                <div className="flex flex-wrap items-center gap-3">
                    <Button size="xs">Extra small</Button>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">Extra large</Button>
                </div>
            </Example>

            <Example title="States">
                <div className="flex flex-wrap gap-3">
                    <Button loading={isLoading} onClick={() => setIsLoading(true)}>
                        Click to load
                    </Button>
                    <Button disabled>Disabled</Button>
                </div>
            </Example>

            <Example title="With icons">
                <div className="flex flex-wrap gap-3">
                    <Button>
                        <PlusIcon className="size-4" strokeWidth={2} />
                        Add item
                    </Button>
                    <Button variant="secondary">
                        <ArrowUpTrayIcon className="size-4" strokeWidth={2} />
                        Upload
                    </Button>
                    <Button variant="danger">
                        <TrashIcon className="size-4" strokeWidth={2} />
                        Delete
                    </Button>
                </div>
            </Example>

            <Example title="As a link" description="Give a button a href to render an Inertia link.">
                <Button href={route('home')} variant="secondary">
                    Go to dashboard
                </Button>
            </Example>
        </>
    );
}
