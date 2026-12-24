export function FieldError({ id, children }) {
    if (!children) return null;

    return (
        <p id={id} className="text-sm text-red-600 dark:text-red-400" role="alert">
            {children}
        </p>
    );
}

/**
 * Label, hint, and error message around an input.
 *
 * @param {string} id - ID of the input
 * @param {React.ReactNode} aside - Shown at the end of the message row, e.g. a counter
 */
export default function Field({ id, label, hint, error, required = false, aside, className = '', children }) {
    return (
        <div className={className}>
            {label && (
                <label id={`${id}-label`} htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-700">
                    {label}
                    {required && <span className="ml-0.5 text-red-500">*</span>}
                </label>
            )}

            {children}

            {(error || hint || aside) && (
                <div className="mt-1.5 flex justify-between gap-4">
                    {error ? (
                        <FieldError id={`${id}-error`}>{error}</FieldError>
                    ) : (
                        <p id={`${id}-hint`} className="text-sm text-gray-500">
                            {hint}
                        </p>
                    )}
                    {aside}
                </div>
            )}
        </div>
    );
}
