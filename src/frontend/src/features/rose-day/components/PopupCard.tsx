import { ReactNode } from 'react';
import { roseDayTheme } from '../roseDayTheme';
import { cn } from '@/lib/utils';

interface PopupCardProps {
  children: ReactNode;
  className?: string;
}

export function PopupCard({ children, className }: PopupCardProps) {
  return (
    <div className={cn(roseDayTheme.popupStrong, 'p-2', className)}>
      {children}
    </div>
  );
}
