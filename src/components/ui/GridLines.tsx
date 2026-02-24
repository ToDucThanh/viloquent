export default function GridLines() {
  return (
    <>
      {/* Left + right border lines */}
      <div className="fixed inset-0 z-20 pointer-events-none flex justify-center">
        <div className="w-full max-w-[1200px] h-full border-x border-white/10" />
      </div>

      {/* Center vertical line */}
      <div className="fixed inset-0 z-[5] pointer-events-none flex justify-center">
        <div className="w-full max-w-[1200px] h-full relative">
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/10" />
        </div>
      </div>
    </>
  );
}
