import { cn } from 'cn';
import logoUrl from '../assets/bas-logo.png?url';

/** Original BAS artwork from https://basconfession.net/assets/logo-34dd24e2.png. */
export function BrandLogo({ className, alt = 'BAS' }: { className?: string; alt?: string }) {
  return <img src={logoUrl} alt={alt} width={3000} height={3000} className={cn('bas-brand-logo', className)} />;
}
