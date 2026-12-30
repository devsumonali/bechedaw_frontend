'use client';

import { toast } from 'sonner';
import { Icon } from '@/components/shared/icon';
import { Photo } from '@/components/ui/media';
import { useAction } from '@/hooks/use-action';
import { compressImage } from '@/lib/images';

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
    async function add(files: File[]) {
        const room = max - images.length;
        if (files.length > room) toast.info(`Only ${max} photo${max === 1 ? '' : 's'} can be added.`);
        await run(async () => {
            const added: string[] = [];
            for (const file of files.slice(0, room)) added.push(await compressImage(file));
            onChange([...images, ...added]);
        });
    }
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.map((image, index) => (
                <div
                    key={`${index}-${image.slice(-24)}`}
                    className="relative aspect-square overflow-hidden rounded-media border border-border-subtle bg-soft-mint"
                >
                    <Photo src={image} alt={`Photo ${index + 1}`} sizes="200px" />
                    {index === 0 && max > 1 && (
                        <span className="absolute bottom-2 left-2 rounded-full bg-white-surface px-2.5 py-1 text-label-sm font-semibold">
                            Cover
                        </span>
                    )}
                    {!disabled && (
                        <div className="absolute right-2 top-2 flex gap-1.5">
                            {index > 0 && (
                                <button
                                    type="button"
                                    aria-label={`Use photo ${index + 1} as the cover`}
                                    onClick={() =>
                                        onChange([image, ...images.filter((_, at) => at !== index)])
                                    }
                                    className="grid size-8 place-items-center rounded-full bg-white-surface text-primary shadow-sm hover:bg-soft-mint"
                                >
                                    <Icon name="star" className="size-4" />
                                </button>
                            )}
                            <button
                                type="button"
                                aria-label={`Remove photo ${index + 1}`}
                                onClick={() => onChange(images.filter((_, at) => at !== index))}
                                className="grid size-8 place-items-center rounded-full bg-white-surface text-danger shadow-sm hover:bg-soft-coral"
                            >
                                <Icon name="trash" className="size-4" />
                            </button>
                        </div>
                    )}
                </div>
            ))}
            {images.length < max && !disabled && (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-media border border-dashed border-primary/50 bg-light-green-surface p-3 text-center text-label-lg font-normal text-body-muted transition-colors focus-within:border-primary hover:bg-soft-mint">
                    {busy ? (
                        <span className="d-loading d-loading-spinner size-6 text-primary" />
                    ) : (
                        <Icon name="upload" className="size-6 text-primary" />
                    )}
                    {busy ? 'Preparing' : 'Add photo'}
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple={max > 1}
                        disabled={busy}
                        onChange={(event) => {
                            const files = [...(event.target.files ?? [])];
                            event.target.value = '';
                            if (files.length) void add(files);
                        }}
                        className="sr-only"
                    />
                </label>
            )}
        </div>
    );
}
