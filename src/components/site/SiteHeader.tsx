import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site-data";
import { Logo } from "./Logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      translate="no"
      className="notranslate sticky top-0 z-50 bg-navy text-primary-foreground shadow-sm"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6">
        <Link to="/" aria-label="CES-MT — página inicial" className="min-w-0">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="relative px-3 py-2 text-sm font-medium text-primary-foreground/85 transition-colors hover:text-cta focus-visible:outline-2 focus-visible:outline-cta"
              activeProps={{
                className:
                  "!text-primary-foreground after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-cta",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/contato"
            className="hidden rounded-md bg-cta px-5 py-2.5 text-sm font-bold tracking-wide text-primary-foreground transition-colors hover:bg-cta-hover sm:inline-flex"
          >
            QUERO AJUDAR
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-md p-2 hover:bg-navy-2 focus-visible:outline-2 focus-visible:outline-cta lg:hidden"
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-[90] bg-black/50"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <aside
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação móvel"
            className="fixed inset-y-0 right-0 z-[100] flex h-full w-3/4 max-w-sm flex-col overflow-y-auto border-l border-navy-2 bg-navy p-6 text-primary-foreground shadow-lg"
          >
            <div className="flex items-center justify-between gap-3">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-md text-primary-foreground/80 hover:bg-navy-2 hover:text-primary-foreground"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Menu móvel" className="mt-8 flex flex-col">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="border-b border-navy-2 py-4 text-lg font-medium hover:text-cta"
                  activeProps={{ className: "text-cta" }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/contato"
              onClick={() => setOpen(false)}
              className="mt-8 block rounded-md bg-cta py-3 text-center font-bold hover:bg-cta-hover"
            >
              QUERO AJUDAR
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}
