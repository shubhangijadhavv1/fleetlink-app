import React from 'react';

const SkeletonBox = ({ className }) => (
  <div className={`bg-slate-200 rounded animate-pulse ${className}`}></div>
);

const SearchResultSkeletonItem = () => (
  <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between gap-4">
    <div className="flex-grow space-y-2">
      <SkeletonBox className="h-5 w-1/3" />
      <div className="flex gap-6">
        <SkeletonBox className="h-4 w-1/4" />
        <SkeletonBox className="h-4 w-1/6" />
        <SkeletonBox className="h-4 w-1/5" />
      </div>
    </div>
    <SkeletonBox className="h-10 w-24 rounded-md" />
  </div>
);

const SearchFormSkeleton = () => {
  return (
    <div className="space-y-4">
      <SearchResultSkeletonItem />
      <SearchResultSkeletonItem />
      <SearchResultSkeletonItem />
    </div>
  );
};

export default SearchFormSkeleton;