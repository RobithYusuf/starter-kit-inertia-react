import { useState } from 'react';
import { Button, ConfirmModal, Modal, Select, TextInput, Tooltip } from '@/Components/UI';
import { useAlert } from '@/Hooks';
import Example from './Example';

export default function Overlays() {
    const [openModal, setOpenModal] = useState(null);
    const [name, setName] = useState('');
    const [size, setSize] = useState('md');
    const { success } = useAlert();

    const close = () => setOpenModal(null);

    return (
        <>
            <Example title="Modal">
                <div className="flex flex-wrap gap-3">
                    <Button onClick={() => setOpenModal('form')}>Open modal</Button>
                    <Button variant="danger" onClick={() => setOpenModal('confirm')}>
                        Ask for confirmation
                    </Button>
                </div>

                <Modal
                    isOpen={openModal === 'form'}
                    onClose={close}
                    title="Example"
                    size={size}
                    footer={
                        <>
                            <Button variant="secondary" onClick={close}>
                                Cancel
                            </Button>
                            <Button onClick={close}>Save</Button>
                        </>
                    }
                >
                    <div className="space-y-4">
                        <TextInput label="Name" value={name} onChange={(event) => setName(event.target.value)} />
                        <Select
                            label="Size of this modal"
                            value={size}
                            onChange={setSize}
                            options={['sm', 'md', 'lg', 'xl']}
                        />
                    </div>
                </Modal>

                <ConfirmModal
                    isOpen={openModal === 'confirm'}
                    onClose={close}
                    onConfirm={() => {
                        close();
                        success('The item has been deleted.');
                    }}
                    title="Delete item?"
                    confirmText="Delete"
                />
            </Example>

            <Example title="Tooltip">
                <div className="flex flex-wrap gap-4">
                    {['top', 'bottom', 'left', 'right'].map((position) => (
                        <Tooltip key={position} content={`Shown on the ${position}`} position={position}>
                            <Button variant="secondary">{position}</Button>
                        </Tooltip>
                    ))}
                </div>
            </Example>
        </>
    );
}
