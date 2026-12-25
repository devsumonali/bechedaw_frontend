'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

type Category = { _id: string; name: string; description?: string; count?: number; image?: string };
export function CategoriesPage() {
    const [items, setItems] = useState<Category[]>([]);
    const [error, setError] = useState('');
    useEffect(() => {
        apiRequest<{ data: Category[] }>('/api/categories')
            .then((r) => setItems(r.data || []))
            .catch((e: Error) => setError(e.message));
    }, []);
    return (
        <main className="min-h-[65vh] bg-main-background px-5 py-14">
            <div className="mx-auto max-w-6xl">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                    Explore by category
                </p>
                <h1 className="mt-2 text-3xl font-bold">Marketplace Categories</h1>
                <p className="mt-2 text-secondary-text">
                    Discover trusted local listings across Bechedaw.
                </p>
                {error && (
                    <p role="alert" className="mt-4 text-sm text-red-700">
                        {error}
                    </p>
                )}
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((x) => (
                        <Link
                            key={x._id}
                            href={`/explore?category=${encodeURIComponent(x._id)}`}
                            className="rounded-2xl border border-border-subtle bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold">{x.name}</h2>
                                <span className="rounded-full bg-soft-mint px-3 py-1 text-xs text-primary">
                                    {x.count || 0} listings
                                </span>
                            </div>
                            <p className="mt-3 text-sm text-secondary-text">
                                {x.description ||
                                    `Browse ${x.name.toLowerCase()} offers from verified sellers.`}
                            </p>
                        </Link>
                    ))}
                </div>
                {!items.length && !error && (
                    <p className="mt-6 rounded-xl border bg-white p-8 text-center text-sm text-secondary-text">
                        Categories are being set up. Please check back soon.
                    </p>
                )}
            </div>
        </main>
    );
}
