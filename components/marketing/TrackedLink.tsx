'use client';

import Link from 'next/link';
import type {ReactNode, MouseEvent} from 'react';
import {trackEvent} from '@/lib/analytics';

type TrackedLinkProps = {
  href: string;
  eventName: string;
  eventParams?: Record<string, string | number | boolean>;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
};

export default function TrackedLink({
  href,
  eventName,
  eventParams,
  className,
  children,
  target,
  rel,
}: TrackedLinkProps) {
  const handleClick = (_event: MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, eventParams);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} target={target} rel={rel}>
      {children}
    </Link>
  );
}
