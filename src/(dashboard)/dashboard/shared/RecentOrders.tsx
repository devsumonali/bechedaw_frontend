import Link from 'next/link';
import { buttonClass, ButtonLink } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { StatusBadge } from '@/components/ui/status';
import { money, orderNumber } from '@/lib/format';
import { ProductCell } from './ProductCell';

export type RecentOrder = {
    _id: string;
    listingTitle: string;
    listingImage?: string;
    buyerName: string;
    sellerName?: string;
    amount: number;
    status: string;
    createdAt: string;
};

/** The latest purchases on the buyer's overview. */
export function RecentOrders({
    orders,
    basePath,
    className,
}: {
    orders: RecentOrder[];
    basePath: string;
    className?: string;
}) {
    // Narrow screens keep the product with its amount, and the status. The product opens the order.
    const optional = '@max-2xl:hidden';
    return (
        <Panel
            title="Recent Orders"
            description="Your latest purchases and delivery updates."
            action={
                <ButtonLink href={basePath} variant="secondary" size="sm">
                    View All
                </ButtonLink>
            }
            className={className}
        >
            {orders.length ? (
                <div className="@container">
                    <table className="w-full text-left text-label-lg font-normal">
                        <thead>
                            <tr className="border-b border-border-subtle font-label text-label-md text-body-muted">
                                <th scope="col" className={`py-2.5 pr-4 font-semibold ${optional}`}>Order ID</th>
                                <th scope="col" className="py-2.5 pr-4 font-semibold">Product</th>
                                <th scope="col" className={`py-2.5 pr-4 font-semibold ${optional}`}>Amount</th>
                                <th scope="col" className="py-2.5 pr-4 font-semibold @max-2xl:pr-0 @max-2xl:text-right">Status</th>
                                <th scope="col" className={`py-2.5 text-right font-semibold ${optional}`}>Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-subtle">
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td className={`whitespace-nowrap py-3 pr-4 font-semibold ${optional}`}>
                                        {orderNumber(order._id)}
                                    </td>
                                    <td className="py-3 pr-4">
                                        <Link href={`${basePath}/${order._id}`} className="block hover:text-primary">
                                            <ProductCell image={order.listingImage} title={order.listingTitle}>
                                                <span className="@2xl:hidden">{money(order.amount)}</span>
                                                {order.sellerName && (
                                                    <span className="@max-2xl:hidden">
                                                        Seller: {order.sellerName}
                                                    </span>
                                                )}
                                            </ProductCell>
                                        </Link>
                                    </td>
                                    <td className={`whitespace-nowrap py-3 pr-4 font-semibold tabular-nums ${optional}`}>
                                        {money(order.amount)}
                                    </td>
                                    <td className="py-3 pr-4 @max-2xl:pr-0 @max-2xl:text-right">
                                        <StatusBadge status={order.status} />
                                    </td>
                                    <td className={`py-3 text-right ${optional}`}>
                                        <Link
                                            href={`${basePath}/${order._id}`}
                                            aria-label={`Details of order ${orderNumber(order._id)}`}
                                            className={buttonClass({ variant: 'soft', size: 'sm' })}
                                        >
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="rounded-media bg-light-green-surface px-6 py-10 text-center text-body-md text-body-muted">
                    You have not ordered anything yet.
                </p>
            )}
        </Panel>
    );
}
