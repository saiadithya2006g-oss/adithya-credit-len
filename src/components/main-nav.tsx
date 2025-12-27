'use client';
import Link from 'next-intl/link';
import { usePathname } from 'next-intl/navigation';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export function MainNav() {
  const pathname = usePathname();
  const t = useTranslations('MainNav');

  const navigation = [
    { name: t('dashboard'), href: '/dashboard' },
    { name: t('profile'), href: '/profile' },
    { name: t('billing'), href: '/billing' },
  ];

  return (
    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            'transition-colors hover:text-primary',
            pathname === item.href ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
