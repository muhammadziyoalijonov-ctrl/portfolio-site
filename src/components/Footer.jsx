export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-green/10 px-[5%] py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="font-mono text-green text-sm">
          <span className="text-text-dim">{"<"}</span>
          MZ
          <span className="text-text-dim">{"/>"}</span>
        </div>

        <p className="font-mono text-xs text-text-dim">
          <span className="text-green">{"// "}</span>
          Designed & Built by Muhammadziyo Alijonov
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => window.open("https://github.com/muhammadziyoalijonov-ctrl", "_blank")}
            className="font-mono text-xs text-text-dim hover:text-green transition-colors"
          >
            GitHub
          </button>
          <button
            onClick={() => window.open("https://www.fiverr.com/zyrk_frontend", "_blank")}
            className="font-mono text-xs text-text-dim hover:text-green transition-colors"
          >
            Fiverr
          </button>
        </div>

      </div>
    </footer>
  );
}