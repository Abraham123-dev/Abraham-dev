interface ProjectBrowserFrameProps {
  image: string;
  alt: string;
  url?: string;
}

export function ProjectBrowserFrame({ image, alt, url }: ProjectBrowserFrameProps) {
  const domain = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  return (
    <div className="w-full rounded-2xl bg-[#141414] ring-1 ring-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1c1c1c] border-b border-white/5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        {domain && (
          <span className="flex-1 bg-black/40 rounded-full px-3 py-1 text-[10px] sm:text-xs font-mono text-muted truncate text-center">
            {domain}
          </span>
        )}
      </div>
      <div className="bg-[#141414] p-3 sm:p-4">
        <img
          src={image}
          alt={alt}
          className="object-contain w-full aspect-[2/1] rounded-lg"
        />
      </div>
    </div>
  );
}
