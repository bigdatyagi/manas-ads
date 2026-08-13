import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import logoAsset from "@/assets/manas-logo.png.asset.json";

export function Nav() {
  const linkCls = "transition hover:text-foreground";
  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
      <div className="flex items-center justify-between rounded-full glass-strong px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="Manas Advertising logo" className="h-9 w-auto" />
          <span className="font-display text-sm font-bold tracking-widest">MANAS</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <Link
            to="/"
            className={linkCls}
            activeProps={{ className: "text-foreground" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link to="/services" className={linkCls} activeProps={{ className: "text-foreground" }}>
            Services
          </Link>
          <Link to="/portfolio" className={linkCls} activeProps={{ className: "text-foreground" }}>
            Portfolio
          </Link>
          <Link to="/about" className={linkCls} activeProps={{ className: "text-foreground" }}>
            About
          </Link>
          <Link to="/contact" className={linkCls} activeProps={{ className: "text-foreground" }}>
            Contact
          </Link>
        </nav>
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Get Quote <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </header>
  );
}
