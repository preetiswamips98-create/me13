export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-primary-500 text-lg font-extrabold text-ink">
          13
        </span>
        <div className="h-1 w-32 overflow-hidden rounded-full bg-primary-100">
          <div className="h-full w-1/3 animate-[marquee_1.2s_ease-in-out_infinite] rounded-full bg-primary-500" />
        </div>
      </div>
    </div>
  );
}
