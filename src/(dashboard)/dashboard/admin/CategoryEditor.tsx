'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';
import { ImageUpload } from '@/components/ui/image-upload';
import { Panel } from '@/components/ui/panel';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { apiSend } from '@/services/api';
import { DashboardPage } from '../shared/Shell';
import { RecordPlaceholder } from './RecordPage';

type Category = {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    isActive?: boolean;
};
const list: [string, string] = ['Categories', '/dashboard/admin/categories'];

export function AdminCategoryEditor({ id }: { id?: string }) {
    const { data, error } = useApi<{ data: Category }>(
        id ? `/api/admin/categories/${encodeURIComponent(id)}` : null,
    );
    if (id && (!data || error))
        return <RecordPlaceholder title="Category" list={list} error={error} />;
    return (
        <DashboardPage
            title={id ? 'Edit Category' : 'Add Category'}
            trail={[['Admin', '/dashboard/admin'], list]}
        >
            <CategoryForm category={data?.data} />
        </DashboardPage>
    );
}

function CategoryForm({ category }: { category?: Category }) {
    const router = useRouter();
    const { busy, run } = useAction();
    const [images, setImages] = useState(category?.image ? [category.image] : []);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const isSaved = await run(async () => {
            if (!images.length) throw new Error('Add a category image.');
            await apiSend(
                category ? 'PUT' : 'POST',
                `/api/admin/categories${category ? `/${encodeURIComponent(category._id)}` : ''}`,
                {
                    name: form.get('name'),
                    description: form.get('description'),
                    image: images[0],
                    isActive: form.get('isActive') === 'on',
                },
            );
        }, 'Category saved.');
        if (isSaved) router.push(list[1]);
    }
    return (
        <form onSubmit={submit} className="mx-auto max-w-3xl">
            <Panel className="lg:p-xl">
                <div className="grid gap-lg">
                    <label className="font-label text-label-lg">
                        Category Name
                        <input
                            required
                            name="name"
                            minLength={2}
                            maxLength={80}
                            defaultValue={category?.name}
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <label className="font-label text-label-lg">
                        Description
                        <textarea
                            name="description"
                            maxLength={500}
                            rows={4}
                            defaultValue={category?.description}
                            className="field mt-1.5 font-normal"
                        />
                    </label>
                    <div>
                        <p className="mb-1.5 font-label text-label-lg">Image</p>
                        <ImageUpload images={images} max={1} onChange={setImages} />
                    </div>
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-media bg-light-green-surface p-4">
                        <span>
                            <span className="block font-label text-label-lg">Active</span>
                            <span className="text-label-lg font-normal text-body-muted">
                                Buyers and sellers can choose an active category.
                            </span>
                        </span>
                        <input
                            type="checkbox"
                            name="isActive"
                            defaultChecked={category?.isActive !== false}
                            className="d-toggle checked:border-primary checked:bg-primary checked:text-white"
                        />
                    </label>
                </div>
                <div className="mt-lg flex flex-wrap justify-end gap-3 border-t border-border-subtle pt-lg">
                <ButtonLink href={list[1]} variant="secondary">
                    Cancel
                </ButtonLink>
                <Button type="submit" busy={busy}>
                    Save Category
                </Button>
                </div>
            </Panel>
        </form>
    );
}
