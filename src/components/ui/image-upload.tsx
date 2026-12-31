'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Icon } from '@/components/shared/icon';
import { Photo } from '@/components/ui/media';
import { useAction } from '@/hooks/use-action';
import { compressImage } from '@/lib/images';

/** One picture shows a single tile. Several show a drop area with their previews below it. */
export function ImageUpload({
    images,
    max,
    onChange,
    disabled = false,
}: {
    images: string[];
    max: number;
    onChange: (images: string[]) => void;
    disabled?: boolean;
}) {
    const { busy, run } = useAction();
    const [isOver, setOver] = useState(false);
    const isMany = max > 1;
    const hasRoom = images.length < max && !disabled;
    async function add(files: File[]) {
        const room = max - images.length;
        if (files.length > room) toast.info(`Only ${max} photo${max === 1 ? '' : 's'} can be added.`);
        await run(async () => {
            const added: string[] = [];
            for (const file of files.slice(0, room)) added.push(await compressImage(file));
            onChange([...images, ...added]);
        });
    }
    const input = (
        <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple={isMany}
            disabled={busy}
            onChange={(event) => {
                const files = [...(event.target.files ?? [])];
                event.target.value = '';
                if (files.length) void add(files);
            }}
            className="sr-only"
        />
    );
    const spinner = <span className="d-loading d-loading-spinner size-6 text-primary" />;
    const area =
        'flex cursor-pointer flex-col items-center justify-center border-dashed border-primary/40 bg-light-green-surface text-center transition-colors has-[:focus-visible]:border-primary hover:bg-soft-mint';
    return (
        <div className="@container grid gap-md">
            {isMany && hasRoom && (
                <label
                    onDragOver={(event) => {
                        event.preventDefault();
                        setOver(true);
                    }}
                    onDragLeave={() => setOver(false)}
                    onDrop={(event) => {
                        event.preventDefault();
                        setOver(false);
                        const files = [...event.dataTransfer.files];
                        if (files.length && !busy) void add(files);
                    }}
                    className={`${area} gap-2 rounded-card border-2 p-xl ${isOver ? 'border-primary bg-soft-mint' : ''}`}
                >
                    <span className="grid size-12 place-items-center rounded-full bg-white-surface text-primary shadow-sm">
                        {busy ? spinner : <Icon name="upload-cloud" className="size-6" />}
                    </span>
                    <span className="font-label text-label-lg">
                        {busy ? 'Preparing your photos' : 'Click to upload or drag & drop'}
                    </span>
                    <span className="text-label-md font-normal text-body-muted">
                        PNG, JPG, or WebP up to 15 MB each
                    </span>
                    {input}
                </label>
            )}
            <div className={`grid gap-3 ${isMany ? 'grid-cols-2 @3xs:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
                {images.map((image, index) => (
                    <div
                        key={`${index}-${image.slice(-24)}`}
                        className="relative aspect-square overflow-hidden rounded-media border border-border-subtle bg-soft-mint"
                    >
                        <Photo src={image} alt={`Photo ${index + 1}`} sizes="200px" />
                        {index === 0 && max > 1 && (
                            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white-surface px-2 py-0.5 text-label-sm font-semibold">
                                Cover
                            </span>
                        )}
                        {!disabled && (
                            <div className="absolute right-1 top-1 flex gap-1">
                                {index > 0 && (
                                    <button
                                        type="button"
                                        aria-label={`Use photo ${index + 1} as the cover`}
                                        onClick={() =>
                                            onChange([image, ...images.filter((_, at) => at !== index)])
                                        }
                                        className="grid size-7 place-items-center rounded-full bg-white-surface text-primary shadow-sm hover:bg-soft-mint"
                                    >
                                        <Icon name="star" className="size-3.5" />
                                    </button>
                                )}
                                <button
                                    type="button"
                                    aria-label={`Remove photo ${index + 1}`}
                                    onClick={() => onChange(images.filter((_, at) => at !== index))}
                                    className="grid size-7 place-items-center rounded-full bg-white-surface text-danger shadow-sm hover:bg-soft-coral"
                                >
                                    <Icon name="close" className="size-3.5" />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
                {hasRoom && (!isMany || images.length > 0) && (
                    <label
                        className={`${area} aspect-square gap-1 rounded-media border p-2 text-label-md font-semibold text-primary`}
                    >
                        {busy ? spinner : <Icon name={isMany ? 'plus' : 'upload'} className="size-5" />}
                        {isMany ? 'Add' : 'Add photo'}
                        {input}
                    </label>
                )}
            </div>
        </div>
    );
}
