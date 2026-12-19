"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function NavLinkItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    ref.current?.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      data-cursor-plain
      className="group relative isolate overflow-hidden rounded-full px-2.5 py-2 font-body text-xs uppercase tracking-[0.12em] xl:px-4 xl:tracking-[0.25em]"
    >
      <span aria-hidden className="liquid-fill absolute inset-0 -z-10 rounded-full bg-gold" />
      <span
        className={cn(
          "relative transition-colors duration-500 group-hover:text-espresso",
          active ? "text-gold-dark" : "text-espresso/70"
        )}
      >
        {label}
      </span>
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-0.5 left-2.5 right-2.5 z-10 xl:left-4 xl:right-4 h-px bg-gold"
        />
      )}
    </Link>
  );
}

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-cinematic",
          scrolled
            ? "border-b border-line bg-ivory/90 shadow-[0_4px_24px_-8px_rgba(156,112,43,0.18)] backdrop-blur-md"
            : "bg-gradient-to-b from-ivory/85 via-ivory/45 to-transparent"
        )}
      >
        <div className="container-prod flex h-20 items-center justify-between md:h-24">
          <Logo size="sm" className="md:hidden" />
          <Logo size="md" className="hidden md:inline-flex" />

          <nav className="hidden items-center lg:flex xl:gap-2">
            {links.map((link) => (
              <NavLinkItem
                key={link.href}
                href={link.href}
                label={link.label}
                active={pathname === link.href}
              />
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <LinkButton
              href="/contact"
              variant="ghost"
              className="hidden whitespace-nowrap !px-4 !py-3 !text-xs !tracking-[0.1em] lg:inline-flex xl:!px-6 xl:!tracking-[0.2em]"
            >
              Plan Your Event
            </LinkButton>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              data-cursor-plain
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-espresso lg:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={links}
      />
    </>
  );
}
