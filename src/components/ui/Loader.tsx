// src/components/ui/Loader.tsx
export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[200px] w-full">
      <div
        className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"
        aria-label="Loading"
        role="status"
      />
    </div>
  );
}
