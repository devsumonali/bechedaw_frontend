import type { Role } from '@/lib/types';

/** Public contact details. Change them here and the whole site follows. */
export const site = {
    name: 'Bechedaw.com',
    email: 'support@bechedaw.com',
    phone: '+880 9600-000000',
    address: 'Dhanmondi, Dhaka 1209, Bangladesh',
    hours: 'Saturday to Thursday, 10\u00a0AM\u00a0–\u00a07\u00a0PM',
    socials: {
        facebook: 'https://www.facebook.com/',
        x: 'https://x.com/',
        instagram: 'https://www.instagram.com/',
        linkedin: 'https://www.linkedin.com/',
    },
};

export const mainLinks = [
    ['Home', '/'],
    ['Browse Listings', '/explore'],
    ['Categories', '/categories'],
    ['About Us', '/about'],
    ['Contact', '/contact'],
] as const;

export const dashboardFor = (role: Role) => `/dashboard/${role}`;

/** Accepts only a path on this site, so a crafted link cannot send people elsewhere. */
export const safeNext = (value: string | null) =>
    value && /^\/(?![/\\])/.test(value) && !value.startsWith('/login') ? value : '';
