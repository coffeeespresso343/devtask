export const Skeleton = ({ className = "" }: { className?: string }) => {
  return <div className={`${className} animate-pulse bg-line`} />;
};

const ProjectSkeleton = () => {
  return (
    <div className="flex flex-col gap-2 p-5 border border-line rounded-card overflow-hidden">
      <div className="flex items-center justify-between">
        <Skeleton className="w-24 h-5 rounded-full" />
        <Skeleton className="w-14 h-5 rounded-full" />
      </div>

      <div className="space-y-2 my-4">
        <Skeleton className="w-full h-2 rounded-2xl" />
        <Skeleton className="w-24 h-2 rounded-2xl" />
      </div>

      <Skeleton className="w-full h-1.5 rounded-2xl mb-2" />

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
        <div className="flex items-center gap-2 justify-between">
          <Skeleton className="w-16 h-5 rounded-2xl" />
          <Skeleton className="w-5 h-5 rounded-full" />
          <Skeleton className="w-5 h-5 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export const ProjectGridSkeleton = ({ count = 4 }: { count?: number }) => {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <ProjectSkeleton key={i} />
      ))}
    </div>
  );
};
