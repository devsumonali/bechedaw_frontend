import { BuyerOrderDetails } from '../../../../../../(dashboard)/dashboard/buyer/OrderDetails';

export default async function BuyerOrderPage({ params }: PageProps<'/dashboard/buyer/orders/[id]'>) {
    const { id } = await params;
    return <BuyerOrderDetails id={id} />;
}
