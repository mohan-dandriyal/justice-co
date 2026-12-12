"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import type { LinkItem } from "@/types/content";

export interface HeaderData {
  links: LinkItem[];
  resources: LinkItem[];
  practiceLinks: LinkItem[];
  consultation: LinkItem;
  labels: {
    resources: string;
    openMenu: string;
    closeMenu: string;
    viewAllPractice: string;
    lightTheme: string;
    darkTheme: string;
  };
}

function Navigation({ path, data }: { path: string; data: HeaderData }) {
  const { links, resources, practiceLinks, consultation, labels } = data;
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState("");
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const active = (href: string) =>
    href === "/" ? path === href : path === href || path.startsWith(`${href}/`);

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobile);
    return () => document.body.classList.remove("menu-open");
  }, [mobile]);

  function close() {
    setMobile(false);
    setOpen("");
  }

  function dropdown(id: string, name: string, href: string | undefined, links: LinkItem[]) {
    const isOpen = open === id;
    return (
      <div
        className={`nav-group ${id === "practice" ? "nav-group-wide" : ""}`}
        onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setOpen(id)}
        onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setOpen("")}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            event.stopPropagation();
            setOpen("");
            event.currentTarget.querySelector("button")?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen("");
        }}
      >
        <button
          type="button"
          className={`nav-link ${(href && active(href)) || links.some((link) => active(link.href)) ? "active" : ""}`}
          aria-expanded={isOpen}
          aria-controls={`menu-${id}`}
          onClick={() => setOpen(isOpen ? "" : id)}
        >
          {name}
          <ChevronDown size={14} aria-hidden="true" />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={`menu-${id}`}
              className="dropdown"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <div className="dropdown-links">
                {links.map(({ label, href: link }) => (
                  <Link
                    onClick={close}
                    key={link}
                    href={link}
                    className={active(link) ? "active" : ""}
                    aria-current={path === link ? "page" : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
              {href && (
                <Link className="dropdown-all" href={href} onClick={close}>
                  {labels.viewAllPractice} →
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <nav
        id="primary-navigation"
        aria-label="Main navigation"
        className={`main-nav ${mobile ? "mobile-open" : ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobile) {
            close();
            mobileToggle.current?.focus();
          }
        }}
      >
        {links.map(({ label, href }) => (
          <div key={href} className="nav-item">
            {href === "/practice-areas" ? (
              dropdown("practice", label, href, practiceLinks)
            ) : (
              <Link
                onClick={close}
                href={href}
                className={`nav-link ${active(href) ? "active" : ""}`}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            )}
            {href === "/case-studies" &&
              dropdown("resources", labels.resources, undefined, resources)}
          </div>
        ))}
        <div className="mobile-consult">
          <PrimaryButton link={consultation} />
        </div>
      </nav>
      <div className="header-controls">
        <ThemeToggle lightLabel={labels.lightTheme} darkLabel={labels.darkTheme} />
        <div className="desktop-consult">
          <PrimaryButton link={consultation} />
        </div>
        <button
          ref={mobileToggle}
          type="button"
          className="icon-button menu-toggle"
          aria-label={mobile ? labels.closeMenu : labels.openMenu}
          aria-controls="primary-navigation"
          aria-expanded={mobile}
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          {mobile ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </>
  );
}

export function HeaderNav({ data, brand }: { data: HeaderData; brand: ReactNode }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <Container className="header-inner">
        {brand}
        <Navigation key={path} path={path} data={data} />
      </Container>
    </header>
  );
}
