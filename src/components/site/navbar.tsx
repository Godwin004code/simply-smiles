 "use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const serviceLinks = [
  { href: "/services#hr", label: "HR & Business Dev" },
  { href: "/services#sales", label: "Sales & Marketing" },
  { href: "/services#personal", label: "Personal Care" },
  { href: "/services#digital", label: "Digital Solutions" },
  { href: "/services#mystery", label: "Mystery Shopping" },
  { href: "/services#home", label: "Home & Office" },
];

const supportLinks = [
  { href: "/personal", label: "Smiles Personal Page" },
  { href: "/placements", label: "Placements & Supports" },
  { href: "/partners", label: "Partners & Volunteers" },
  { href: "/contact", label: "Contact" },
  { href: "/resources", label: "Resources" },
];

export function Navbar({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b border-border/60 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70",
        className
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-primary">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
            SS
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold text-foreground">Simply Smiles</p>
            <p className="text-xs text-muted-foreground">People-first solutions</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-foreground/80 lg:flex">
          <Link
            href="/"
            className="rounded-md px-2 py-1 transition hover:bg-muted hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="rounded-md px-2 py-1 transition hover:bg-muted hover:text-foreground"
          >
            About
          </Link>

          <div className="group relative">
            <Link
              href="/services"
              className="flex items-center gap-1 rounded-md px-2 py-1 transition hover:bg-muted hover:text-foreground"
            >
              Services
              <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
            </Link>
            <div className="pointer-events-none absolute left-0 top-full mt-2 w-64 rounded-xl border border-border/70 bg-white/95 p-3 opacity-0 shadow-card transition duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
              <ul className="space-y-2 text-sm text-foreground/90">
                {serviceLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-md px-2 py-1 transition hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-md px-2 py-1 transition hover:bg-muted hover:text-foreground"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Support
              <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
            </button>
            <div className="pointer-events-none absolute left-0 top-full mt-2 w-64 rounded-xl border border-border/70 bg-white/95 p-3 opacity-0 shadow-card transition duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
              <ul className="space-y-2 text-sm text-foreground/90">
                {supportLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-md px-2 py-1 transition hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <Link href="/contact" className="hidden sm:block">
              <Button variant="ghost" size="sm">
                Talk to us
              </Button>
            </Link>
            <Link href="/services">
              <Button size="sm" className="shadow">
                Book a session
              </Button>
            </Link>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-white lg:hidden">
          <div className="container space-y-6 py-4">
            <div className="grid gap-2 text-sm font-medium text-foreground/90">
              <Link
                href="/"
                className="rounded-md px-2 py-2 transition hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="rounded-md px-2 py-2 transition hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  <span>Services</span>
                </div>
                <div className="grid gap-1">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-2 py-2 text-sm transition hover:bg-white"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border/70 bg-muted/40 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  <span>Support</span>
                </div>
                <div className="grid gap-1">
                  {supportLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-2 py-2 text-sm transition hover:bg-white"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/contact" onClick={() => setOpen(false)}>
                <Button variant="ghost" className="w-full sm:w-auto">
                  Talk to us
                </Button>
              </Link>
              <Link href="/services" onClick={() => setOpen(false)}>
                <Button className="w-full sm:w-auto shadow">
                  Book a session
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

