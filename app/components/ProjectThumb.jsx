export default function ProjectThumb({ type }) {
  if (type === "dark") {
    return (
      <div className="relative flex h-[170px] items-center justify-center overflow-hidden border border-ink/10 bg-gradient-to-br from-[#101B2E] to-[#0B1220]">
        <div className="h-full w-full p-4">
          <div className="mb-2.5 flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          </div>
          <div className="mb-2 h-1.5 w-3/5 bg-white/30" />
          <div className="flex h-[60px] items-end gap-1.5">
            <div className="flex-1 bg-signal opacity-75" style={{ height: "35%" }} />
            <div className="flex-1 bg-signal opacity-75" style={{ height: "70%" }} />
            <div className="flex-1 bg-signal opacity-75" style={{ height: "50%" }} />
            <div className="flex-1 bg-signal opacity-75" style={{ height: "90%" }} />
            <div className="flex-1 bg-signal opacity-75" style={{ height: "40%" }} />
            <div className="flex-1 bg-signal opacity-75" style={{ height: "65%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (type === "light") {
    return (
      <div className="relative flex h-[170px] items-center justify-center overflow-hidden border border-ink/10 bg-gradient-to-br from-[#EFE7DA] to-[#E3D6BE]">
        <div className="h-full w-full p-4">
          <div className="mb-2.5 flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
          </div>
          <div className="font-display text-xl font-bold leading-tight text-[#151B12]">
            Shop
            <br />
            smarter.
          </div>
          <div className="mt-3 flex gap-1.5">
            <div className="h-5.5 w-5.5 rounded-full bg-signal" />
            <div className="h-5.5 w-5.5 rounded-full bg-[#151B12]" />
            <div className="h-5.5 w-5.5 rounded-full bg-[#C8BBA0]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[170px] items-center justify-center overflow-hidden border border-ink/10 bg-gradient-to-br from-[#0F1B17] to-[#143028]">
      <div className="flex h-full w-full flex-col items-center p-4">
        <div className="mb-2.5 flex w-full gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
        <div className="mx-auto w-[66px] rounded-[10px] border-2 border-white/35 px-1.5 py-2">
          <div className="mb-1.5 h-1 w-[70%] rounded-sm bg-white/20" />
          <div className="mb-1.5 h-1 w-1/2 rounded-sm bg-white/20" />
          <div className="mt-2 h-6.5 rounded-sm border border-white/10 bg-white/[0.06]" />
          <div className="mt-1.5 h-6.5 rounded-sm border border-white/10 bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}