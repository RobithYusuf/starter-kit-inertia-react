import { CloudArrowUpIcon, DocumentIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useEffect, useId, useRef, useState } from 'react';
import { formatFileSize } from '@/Utils/formatters';
import Field from './Field';
import { fieldAria } from './fieldProps';

/**
 * Check a file against an "accept" attribute such as "image/*,.pdf". This is
 * only a convenience for the user, always validate uploads on the server.
 */
function isAccepted(file, accept) {
    if (!accept) return true;

    return accept.split(',').some((rule) => {
        const type = rule.trim().toLowerCase();

        if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type);
        if (type.endsWith('/*')) return file.type.startsWith(type.slice(0, -1));

        return file.type === type;
    });
}

/**
 * Drag and drop upload.
 *
 * @param {File|File[]|null} value - One file, or an array when "multiple" is set
 * @param {function} onChange - Called with the new value
 * @param {string} accept - e.g. "image/*,.pdf"
 * @param {number} maxSize - Maximum size per file in bytes
 * @param {number} maxFiles - Maximum number of files when "multiple" is set
 * @param {boolean} preview - List the selected files
 */
export default function FileUpload({
    value,
    onChange,
    label,
    accept,
    multiple = false,
    maxSize = 5 * 1024 * 1024,
    maxFiles = 5,
    error,
    hint,
    disabled = false,
    required = false,
    preview = true,
    description = `${accept ?? 'Any file'} (max. ${formatFileSize(maxSize)})`,
    className = '',
    id,
    name,
}) {
    const [isDragging, setIsDragging] = useState(false);
    const [rejection, setRejection] = useState('');
    const inputRef = useRef(null);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const files = [value ?? []].flat();
    const message = error || rejection;

    const update = (newFiles) => onChange?.(multiple ? newFiles : (newFiles[0] ?? null));

    const addFiles = (selection) => {
        const added = [...selection];
        const limit = multiple ? maxFiles : 1;
        const accepted = [];
        let problem = '';

        for (const file of added) {
            if (!isAccepted(file, accept)) {
                problem = `${file.name} is not an allowed file type.`;
            } else if (file.size > maxSize) {
                problem = `${file.name} is larger than ${formatFileSize(maxSize)}.`;
            } else {
                accepted.push(file);
            }
        }

        // Without "multiple", a new file replaces the current one.
        const current = multiple ? files : [];

        if (current.length + accepted.length > limit) {
            problem = limit === 1 ? 'Only one file is allowed.' : `No more than ${limit} files are allowed.`;
        }

        setRejection(problem);

        if (accepted.length > 0) {
            update([...current, ...accepted].slice(0, limit));
        }
    };

    const removeFile = (index) => {
        setRejection('');
        update(files.filter((_, fileIndex) => fileIndex !== index));
    };

    return (
        <Field id={inputId} label={label} error={message} hint={hint} required={required} className={className}>
            <div
                onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(!disabled);
                }}
                onDragLeave={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
                }}
                onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);

                    if (!disabled) addFiles(event.dataTransfer.files);
                }}
                className={`relative rounded-xl border-2 border-dashed p-6 text-center transition-colors has-focus-visible:border-primary-500 ${message ? 'border-red-500' : 'border-gray-300'} ${isDragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10' : ''} ${disabled ? 'bg-gray-100 opacity-60' : 'hover:border-primary-400 hover:bg-gray-50'}`}
            >
                {/* Invisible, but still usable with the keyboard and screen readers. */}
                <input
                    ref={inputRef}
                    type="file"
                    id={inputId}
                    name={name}
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    onChange={(event) => {
                        addFiles(event.target.files);
                        event.target.value = '';
                    }}
                    aria-label={label ? undefined : 'Upload file'}
                    {...fieldAria({ id: inputId, error: message, hint, required })}
                    className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                />

                <CloudArrowUpIcon className="mx-auto mb-2 size-10 text-gray-400" />
                <p className="text-sm text-gray-600">
                    <span className="font-medium text-primary-600 dark:text-primary-400">Click to upload</span> or drag
                    and drop
                </p>
                <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>

            {preview && files.length > 0 && (
                <ul className="mt-4 space-y-3">
                    {files.map((file, index) => (
                        <li
                            key={`${file.name}-${file.lastModified}-${index}`}
                            className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
                        >
                            <FilePreview file={file} />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900">{file.name}</p>
                                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                            </div>
                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removeFile(index)}
                                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-red-600"
                                    aria-label={`Remove ${file.name}`}
                                >
                                    <XMarkIcon className="size-5" />
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </Field>
    );
}

function FilePreview({ file }) {
    const imageRef = useRef(null);
    const isImage = file.type.startsWith('image/');

    // The browser keeps the file in memory until its URL is revoked.
    useEffect(() => {
        if (!isImage) return;

        const url = URL.createObjectURL(file);
        imageRef.current.src = url;

        return () => URL.revokeObjectURL(url);
    }, [file, isImage]);

    return isImage ? (
        <img ref={imageRef} alt="" className="size-12 shrink-0 rounded-lg object-cover" />
    ) : (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-200 text-gray-500">
            <DocumentIcon className="size-6" />
        </span>
    );
}
