import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import Buttons from '@/Components/Gallery/Buttons';
import DataDisplay from '@/Components/Gallery/DataDisplay';
import Feedback from '@/Components/Gallery/Feedback';
import Forms from '@/Components/Gallery/Forms';
import Navigation from '@/Components/Gallery/Navigation';
import Overlays from '@/Components/Gallery/Overlays';
import { TabContent, TabList, TabPanel, Tabs, TabTrigger } from '@/Components/UI';

const SECTIONS = [
    { name: 'Buttons', component: Buttons },
    { name: 'Forms', component: Forms },
    { name: 'Feedback', component: Feedback },
    { name: 'Data display', component: DataDisplay },
    { name: 'Navigation', component: Navigation },
    { name: 'Overlays', component: Overlays },
];

/**
 * Examples of all UI components. When you do not need this page anymore, delete
 * it together with Components/Gallery, its route, and its navigation item.
 */
export default function ComponentsIndex() {
    return (
        <>
            <Head title="Components" />
            <PageHeader
                title="Components"
                description="Examples of the components in resources/js/Components/UI."
                breadcrumbs={[{ label: 'Components' }]}
            />

            <Tabs defaultValue="Buttons" variant="pills">
                <TabList>
                    {SECTIONS.map((section) => (
                        <TabTrigger key={section.name} value={section.name}>
                            {section.name}
                        </TabTrigger>
                    ))}
                </TabList>
                <TabContent>
                    {SECTIONS.map((section) => (
                        <TabPanel key={section.name} value={section.name} className="space-y-6">
                            <section.component />
                        </TabPanel>
                    ))}
                </TabContent>
            </Tabs>
        </>
    );
}
