export const SkeletonCard: React.FC = () => (
  <div className="rounded-2xl border border-gray-100 bg-white p-6">
    <div className="h-3.5 w-1/5 animate-pulse rounded-md bg-gray-100" />
    <div className="mt-3.5 h-5.5 w-4/5 animate-pulse rounded-md bg-gray-100" />
    <div className="mt-3 h-3.5 w-full animate-pulse rounded-md bg-gray-100" />
    <div className="mt-2 h-3.5 w-[90%] animate-pulse rounded-md bg-gray-100" />
    <div className="mt-5 flex justify-between border-t border-gray-100 pt-4">
      <div className="h-3.5 w-[30%] animate-pulse rounded-md bg-gray-100" />
      <div className="h-3.5 w-[15%] animate-pulse rounded-md bg-gray-100" />
    </div>
  </div>
);
