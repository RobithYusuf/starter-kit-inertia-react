import { ChevronDownIcon } from '@heroicons/react/24/outline';
import {
    Accordion,
    AccordionItem,
    Breadcrumb,
    Button,
    Dropdown,
    DropdownDivider,
    DropdownItem,
    DropdownLabel,
    DropdownMenu,
    DropdownTrigger,
    TabContent,
    TabList,
    TabPanel,
    Tabs,
    TabTrigger,
} from '@/Components/UI';
import { useAlert } from '@/Hooks';
import Example from './Example';

export default function Navigation() {
    const { info } = useAlert();

    return (
        <>
            <Example title="Tabs">
                <div className="space-y-8">
                    {['default', 'pills', 'underline'].map((variant) => (
                        <Tabs key={variant} defaultValue="profile" variant={variant}>
                            <TabList>
                                <TabTrigger value="profile">Profile</TabTrigger>
                                <TabTrigger value="settings">Settings</TabTrigger>
                                <TabTrigger value="disabled" disabled>
                                    Disabled
                                </TabTrigger>
                            </TabList>
                            <TabContent className="text-gray-600">
                                <TabPanel value="profile">Content of the profile tab.</TabPanel>
                                <TabPanel value="settings">Content of the settings tab.</TabPanel>
                            </TabContent>
                        </Tabs>
                    ))}
                </div>
            </Example>

            <Example title="Accordion">
                <Accordion defaultValue="react">
                    <AccordionItem value="react" title="What is React?">
                        A JavaScript library for building user interfaces from small, isolated components.
                    </AccordionItem>
                    <AccordionItem value="inertia" title="What is Inertia.js?">
                        It lets you build single-page apps with classic server-side routing and controllers.
                    </AccordionItem>
                    <AccordionItem value="laravel" title="What is Laravel?">
                        A PHP framework with expressive, elegant syntax.
                    </AccordionItem>
                </Accordion>
            </Example>

            <Example title="Dropdown">
                <Dropdown>
                    <DropdownTrigger>
                        <Button variant="secondary">
                            Options
                            <ChevronDownIcon className="size-4" strokeWidth={2} />
                        </Button>
                    </DropdownTrigger>
                    <DropdownMenu>
                        <DropdownLabel>Actions</DropdownLabel>
                        <DropdownItem onClick={() => info('Edit')}>Edit</DropdownItem>
                        <DropdownItem onClick={() => info('Duplicate')}>Duplicate</DropdownItem>
                        <DropdownItem disabled>Archive</DropdownItem>
                        <DropdownDivider />
                        <DropdownItem danger onClick={() => info('Delete')}>
                            Delete
                        </DropdownItem>
                    </DropdownMenu>
                </Dropdown>
            </Example>

            <Example title="Breadcrumb">
                <Breadcrumb
                    items={[
                        { label: 'Dashboard', href: route('home') },
                        { label: 'Components', href: route('admin.components') },
                        { label: 'Breadcrumb' },
                    ]}
                />
            </Example>
        </>
    );
}
