'use client'

import { usePathname } from 'next/navigation'

export const useActiveRoute = (route: string) => {
    const pathname = usePathname();
    return !!pathname?.startsWith(route);
}