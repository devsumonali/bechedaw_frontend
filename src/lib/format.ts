export const money = (amount: number | undefined | null) =>
    `৳${Number(amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export const count = (value: number | undefined | null) =>
    Number(value || 0).toLocaleString('en-IN');

/** Keeps a date on one line. */
const unbroken = (text: string) => text.replaceAll(' ', '\u00a0');

const zone = { timeZone: 'Asia/Dhaka' } as const;
export const shortDate = (value?: string | null) =>
    value
        ? unbroken(
              new Date(value).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  ...zone,
              }),
          )
        : '—';

export const dateTime = (value?: string | null) =>
    value
        ? new Date(value).toLocaleString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
              ...zone,
          })
        : '—';

/** "2026-07" becomes "Jul". */
export const monthLabel = (value: string) =>
    new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-GB', {
        month: 'short',
        timeZone: 'UTC',
    });

/** Orders use long ids. People see and search by the first part. */
export const orderNumber = (id: string) =>
    `#${(id.startsWith('demo-') ? id.replace('demo-order-', 'DEMO-') : id.slice(0, 8)).toUpperCase()}`;

const conditionLabels: Record<string, string> = {
    new: 'New',
    'like-new': 'Like New',
    used: 'Gently Used',
    refurbished: 'Refurbished',
};
export const conditions = Object.entries(conditionLabels).map(([value, label]) => ({
    value,
    label,
}));
export const conditionLabel = (value?: string) => conditionLabels[value ?? ''] ?? 'Pre-owned';

export const initials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] ?? '')
        .join('')
        .toUpperCase() || 'B';

export const errorMessage = (error: unknown, fallback = 'Something went wrong. Please try again.') =>
    error instanceof Error && error.message ? error.message : fallback;
