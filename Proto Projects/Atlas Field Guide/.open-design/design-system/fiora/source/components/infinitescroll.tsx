// Source: src/components/common/InfiniteScroll.tsx
import { type ReactNode, useEffect, useRef } from 'react';

interface InfiniteScrollProps {
  children: ReactNode;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  isLoading?: boolean;
  loadingComponent?: ReactNode;
  className?: string;
  sentinelClassName?: string;
  threshold?: number;
}

export default function InfiniteScroll({
  children,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
  isLoading = false,
  loadingComponent,
  className = '',
  sentinelClassName = 'h-10',
  threshold = 0.1,
}: InfiniteScrollProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, threshold]);

  const defaultLoader = (
    <div className='flex items-center justify-center py-4'>
      <div className='animate-spin w-6 h-6 border-3 border-(--content-primary-default) border-t-transparent rounded-full' />
    </div>
  );

  if (isLoading) {
    return (
      <div className='flex items-center justify-center py-12'>
        <div className='animate-spin w-8 h-8 border-4 border-(--content-primary-default) border-t-transparent rounded-full' />
      </div>
    );
  }

  return (
    <div className={`w-full h-full overflow-y-scroll ${className}`}>
      {children}
      <div ref={loadMoreRef} className={sentinelClassName} />
      {isFetchingNextPage && (loadingComponent || defaultLoader)}
    </div>
  );
}
