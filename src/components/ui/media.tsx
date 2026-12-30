'use client';

import Image from 'next/image';
import { useState } from 'react';
import { fallbackImage, imageUrl } from '@/lib/images';
import { initials } from '@/lib/format';

/** Fills its positioned parent. Handles site artwork, remote URLs, and uploaded data URLs. */
export function Photo({
    src,
    alt,
    sizes,
    className = 'object-cover',
    preload = false,
}: {
    src?: string | null;
    alt: string;
    sizes: string;
    className?: string;
    preload?: boolean;
}) {
    const wanted = imageUrl(src);
    const [broken, setBroken] = useState('');
    const url = broken === wanted ? fallbackImage : wanted;
    return (
        <Image
            src={url}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            unoptimized={!url.startsWith('/')}
            onError={() => setBroken(wanted)}
            className={className}
        />
    );
}

export function Avatar({
    name,
    image,
    className = 'size-10 text-label-md',
}: {
    name?: string;
    image?: string | null;
    className?: string;
}) {
    return (
        <span
            className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-soft-mint font-title font-bold text-primary-hover ${className}`}
        >
            {image ? <Photo src={image} alt="" sizes="120px" /> : initials(name)}
        </span>
    );
}
