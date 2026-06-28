import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/accounts", label: "Accounts" },
  { to: "/services", label: "Services" },
  { to: "/analytics", label: "Analytics" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/95 shadow-sm border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center gap-6">
        <Link to="/" className="hover-scale">
          <Logo />
        </Link>
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative px-3 py-2 text-sm font-semibold text-foreground/90 hover:text-brand transition-colors group"
              activeProps={{ className: "text-brand" }}
            >
              {l.label}
              <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-brand-green scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
            </Link>
          ))}
        </nav>
        <Link
          to="/accounts"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-24px_rgba(25,83,31,0.9)] transition hover:bg-brand-green-dark"
        >
          Open Account
          <span className="inline-flex h-4 w-4 items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 18l6-6-6-6" />
            </svg>
          </span>
        </Link>
        <div className="lg:hidden ml-auto">
          <button className="p-2 text-foreground" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border bg-white"
          >
            <div className="flex flex-col p-4 gap-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-md hover:bg-muted text-sm font-medium"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}