import createMiddleware from 'next-intl/middleware';
import { routing } from './src/navigation';

export default createMiddleware(routing);

export const config = {
    // Match only internationalized pathnames
    matcher: ['/', '/(ar|en)/:path*']
};
