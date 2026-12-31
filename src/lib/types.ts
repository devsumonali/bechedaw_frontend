export type Role = 'user' | 'seller' | 'admin';
export type SellerStatus = 'pending' | 'approved' | 'rejected';

export type SessionUser = {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    role: Role;
    sellerStatus?: SellerStatus | null;
    isSuspended?: boolean | null;
};

export type PageInfo = { page: number; limit: number; total: number; pages: number };
export type Page<T> = { data: T[]; pagination: PageInfo; counts?: Record<string, number> };

export type Category = {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    count: number;
};

export type ListingCardData = {
    _id: string;
    title: string;
    description: string;
    image?: string;
    price: number;
    previousPrice?: number;
    condition: string;
    location: string;
    category: string;
    sellerName?: string;
    sellerRating: number;
    sellerReviewCount: number;
    status?: string;
    isFeatured?: boolean;
};

export type Payment = {
    _id: string;
    transactionId: string;
    orderId: string;
    amount: number;
    method: string;
    status: string;
    settlementStatus?: string;
    failureReason?: string;
    listingTitle?: string;
    buyerName?: string;
    sellerName?: string;
    createdAt: string;
};

type Person = { name?: string; email?: string; phone?: string; businessName?: string };
export type Order = {
    _id: string;
    listingId: string;
    listingTitle: string;
    listingImage?: string;
    listing?: { condition?: string; location?: string };
    buyerId: string;
    sellerId: string;
    buyerName: string;
    sellerName: string;
    buyer?: Person;
    seller?: Person;
    amount: number;
    status: string;
    paymentStatus: string;
    shippingName?: string;
    shippingPhone?: string;
    shippingAddress?: string;
    shippingCity?: string;
    createdAt: string;
    paidAt?: string;
    shippedAt?: string;
    deliveredAt?: string;
    cancelledAt?: string;
    cancelReason?: string;
    refundedAt?: string;
    refundRequest?: { status: string; reason?: string; note?: string; requestedAt?: string };
    review?: { rating: number; comment: string; createdAt: string };
    reviewSubmitted: boolean;
    payments?: Payment[];
    settlement?: { gross: number; fee: number; payout: number };
    viewerIs?: 'buyer' | 'seller';
};

export type Notification = {
    _id: string;
    type?: string;
    title: string;
    message: string;
    link?: string;
    read?: boolean;
    createdAt: string;
};

export type MonthRow = { month: string; orders: number; revenue: number; listings?: number };
