import Button from '@/Components/UI/Button';

/**
 * Buttons at the bottom of a form.
 *
 * @param {string} cancelHref
 */
export default function FormActions({ cancelHref, submitText = 'Save', processing = false, disabled = false }) {
    return (
        <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">
            <Button variant="secondary" href={cancelHref}>
                Cancel
            </Button>
            <Button type="submit" loading={processing} disabled={disabled}>
                {submitText}
            </Button>
        </div>
    );
}
