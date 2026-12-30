import type { Metadata } from 'next';
import { CategoriesPage } from '@/screens/listings/CategoriesPage';

export const metadata: Metadata = { title: 'Categories' };

export default function CategoriesRoute() {
    return <CategoriesPage />;
}
