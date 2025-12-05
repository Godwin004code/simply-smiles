import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="container grid gap-10 py-10 md:grid-cols-4">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-primary">Simply Smiles</p>
          <p className="text-sm text-muted-foreground">
            People-oriented solutions in HR, business development, personal care, and
            digital experiences—crafted to leave every client with a smile.
          </p>
          <Button asChild variant="accent" size="sm" className="shadow-sm">
            <Link href="/services">Book a session</Link>
          </Button>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link className="hover:text-foreground" href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/resources">
                Resources
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Support</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link className="hover:text-foreground" href="/contact">
                Contact
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/placements">
                Placements &amp; supports
              </Link>
            </li>
            <li>
              <Link className="hover:text-foreground" href="/partners">
                Partners &amp; volunteers
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Reach us</p>
          <p className="text-sm text-muted-foreground">
            Mississauga, Brampton
            <br />
            +234 803 581 5651 / +234 810 723 9266
            <br />
            smilesngc@gmail.com
          </p>
          <p className="text-xs text-muted-foreground">
            We respond to every complaint within 24 hours.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 bg-white/50 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Simply Smiles Services Ltd. All rights reserved.
      </div>
    </footer>
  );
}

