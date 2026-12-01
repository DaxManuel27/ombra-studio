"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import styles from "./Nav.module.css";

const links = [
  { label: "Work", href: "#" },
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    (open ? closeRef : openRef).current?.focus();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={styles.nav}>
        <button
          ref={openRef}
          className={styles.menuBtn}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(true)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/icon-menu.svg" width={28} height={18} alt="" />
        </button>
        <nav className={styles.links} aria-label="Primary">
          {links.map((l) => (
            <Link key={l.label} className={styles.link} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Button href="#" variant="cream">
            Contact
          </Button>
        </nav>
      </header>

      <div
        id="menu"
        className={`${styles.sheet} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <button ref={closeRef} className={styles.close} aria-label="Close menu" onClick={() => setOpen(false)}>
          &times;
        </button>
        <nav aria-label="Menu">
          {[...links, { label: "Contact", href: "#" }].map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
