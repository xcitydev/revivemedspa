"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { primaryCareServices, medSpaServices } from "@/lib/services";
import { site } from "@/lib/site";

const dropdowns = [
  {
    label: "Primary Care",
    href: "/primary-care",
    items: primaryCareServices.map((s) => ({
      label: s.navLabel,
      href: `/primary-care/${s.slug}`,
    })),
  },
  {
    label: "Med Spa",
    href: "/med-spa",
    items: medSpaServices.map((s) => ({
      label: s.navLabel,
      href: `/med-spa/${s.slug}`,
    })),
  },
] as const;

const flatLinks = [
  { label: "Specials", href: "/specials" },
  { label: "Reviews", href: "/reviews" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-cream/85 shadow-[0_1px_0_rgba(22,24,29,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {dropdowns.map((menu) => (
            <div
              key={menu.label}
              className="relative"
              onMouseEnter={() => {
                cancelClose();
                setOpenMenu(menu.label);
              }}
              onMouseLeave={scheduleClose}
            >
              <Link
                href={menu.href}
                aria-expanded={openMenu === menu.label}
                aria-haspopup="true"
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 hover:text-gold ${
                  pathname.startsWith(menu.href) ? "text-gold" : "text-ink"
                }`}
              >
                {menu.label}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    openMenu === menu.label ? "rotate-180" : ""
                  }`}
                />
              </Link>
              <AnimatePresence>
                {openMenu === menu.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: 4, filter: "blur(2px)" }}
                    transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                    style={{ transformOrigin: "top center" }}
                    className="absolute left-0 top-full pt-2"
                  >
                    <div className="w-60 rounded-2xl bg-white p-2 shadow-[0_0_0_1px_rgba(22,24,29,0.06),0_8px_32px_-8px_rgba(22,24,29,0.18)]">
                      <Link
                        href={menu.href}
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-cream hover:text-gold"
                      >
                        All {menu.label} →
                      </Link>
                      <div className="my-1 h-px bg-line" />
                      {menu.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block rounded-xl px-4 py-2.5 text-sm text-ink-soft transition-colors duration-150 hover:bg-cream hover:text-gold"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {flatLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 hover:text-gold ${
                pathname.startsWith(link.href) ? "text-gold" : "text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-gold"
          >
            <Phone size={15} className="text-gold" />
            {site.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-cream transition-all duration-200 hover:bg-gold active:scale-[0.97]"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="rounded-full p-2 text-ink transition-colors hover:text-gold lg:hidden"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0 }}
            className="overflow-hidden border-t border-line bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
              className="max-h-[calc(100dvh-70px)] overflow-y-auto px-6 pb-8 pt-4"
            >
              {dropdowns.map((menu) => (
                <MobileGroup key={menu.label} menu={menu} />
              ))}
              {flatLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, x: -8 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={link.href}
                    className="block border-b border-line py-4 font-display text-2xl text-ink transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-6 flex flex-col gap-3"
              >
                <Link
                  href="/contact"
                  className="rounded-full bg-ink py-3.5 text-center font-medium text-cream transition-colors hover:bg-gold"
                >
                  Book Now
                </Link>
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-ink/15 py-3.5 font-medium text-ink"
                >
                  <Phone size={16} className="text-gold" />
                  {site.phone}
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileGroup({
  menu,
}: {
  menu: { label: string; href: string; items: readonly { label: string; href: string }[] };
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }}
      className="border-b border-line"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 font-display text-2xl text-ink transition-colors hover:text-gold"
      >
        {menu.label}
        <ChevronDown
          size={20}
          className={`text-gold transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-2">
              <Link href={menu.href} className="block py-2 text-sm font-semibold text-gold">
                All {menu.label} →
              </Link>
              {menu.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-2 text-base text-ink-soft transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
