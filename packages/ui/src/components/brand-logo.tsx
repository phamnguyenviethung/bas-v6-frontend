import { cn } from 'cn';
import logoUrl from '../assets/bas-logo.png?url';

/** Original BAS artwork from https://basconfession.net/assets/logo-34dd24e2.png. */
export function BrandLogo({ className, alt = 'BAS' }: { className?: string; alt?: string }) {
  return <img src={logoUrl} alt={alt} width={192} height={192} className={cn('bas-brand-logo', className)} />;
}
