import { ListingDetails } from '@/screens/listings/ListingDetails';

export default async function ListingPage({ params }: PageProps<'/listings/[id]'>) {
    const { id } = await params;
    return <ListingDetails id={id} />;
}
