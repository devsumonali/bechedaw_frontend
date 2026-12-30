'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { errorMessage } from '@/lib/format';
import type { SessionUser } from '@/lib/types';
import { apiRequest, apiSend } from '@/services/api';
import { getCurrentUser, signOut } from '@/services/authService';

type SessionState = {
    user: SessionUser | null;
    /** "error" means the API did not answer, which is different from being signed out. */
    status: 'loading' | 'ready' | 'error';
    refresh: () => Promise<SessionUser | null>;
    logout: () => Promise<void>;
    saved: string[];
    toggleSaved: (listingId: string) => Promise<void>;
};

const SessionContext = createContext<SessionState | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [session, setSession] = useState<Pick<SessionState, 'user' | 'status'>>({
        user: null,
        status: 'loading',
    });
    const [saved, setSaved] = useState<string[]>([]);

    const refresh = useCallback(async () => {
        try {
            const user = await getCurrentUser();
            setSession({ user, status: 'ready' });
            if (user && user.role !== 'admin')
                apiRequest<{ data: string[] }>('/api/wishlist/ids')
                    .then((result) => setSaved(result.data))
                    .catch(() => undefined);
            else setSaved([]);
            return user;
        } catch {
            setSession((current) => ({ ...current, status: 'error' }));
            return null;
        }
    }, []);

    useEffect(() => {
        // The session cookie is HTTP-only, so only the API can say who is signed in.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void refresh();
    }, [refresh]);

    async function logout() {
        try {
            await signOut();
        } catch (error) {
            toast.error(errorMessage(error, 'You could not be signed out. Please try again.'));
            return;
        }
        // A full page load drops everything that belonged to the signed-in account.
        window.location.assign('/');
    }

    async function toggleSaved(listingId: string) {
        const wasSaved = saved.includes(listingId);
        const without = (ids: string[]) => ids.filter((id) => id !== listingId);
        setSaved((ids) => (wasSaved ? without(ids) : [...ids, listingId]));
        try {
            await apiSend(
                wasSaved ? 'DELETE' : 'PUT',
                `/api/wishlist/${encodeURIComponent(listingId)}`,
            );
            toast.success(wasSaved ? 'Removed from your wishlist.' : 'Saved to your wishlist.');
        } catch (error) {
            setSaved((ids) => (wasSaved ? [...ids, listingId] : without(ids)));
            toast.error(errorMessage(error));
        }
    }

    return (
        <SessionContext value={{ ...session, refresh, logout, saved, toggleSaved }}>
            {children}
        </SessionContext>
    );
}

export function useSession() {
    const session = useContext(SessionContext);
    if (!session) throw new Error('useSession must be used inside SessionProvider.');
    return session;
}
