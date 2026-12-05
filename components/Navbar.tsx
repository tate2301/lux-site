"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useShopBag } from "./ShopBagProvider";
const links = [
  ["/shop", "Shop"],
  ["/delivery-fee", "Delivery fee"],
  ["/#how-it-works", "How it works"],
  ["/#zones", "Coverage"],
  ["/partners", "Partners"],
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { itemCount, openBuyModal } = useShopBag();
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="lux-nav">
      <nav aria-label="Main navigation">
        <Link
          className="lux-logo"
          href="/"
          aria-label="Lux Liquor home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/logo.png"
            alt="Lux Liquor"
            width={128}
            height={40}
            priority
          />
        </Link>
        <div className="lux-nav-links">
          {links.map(([href, label]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="lux-nav-actions">
          {itemCount > 0 && (
            <button
              className="lux-cart"
              type="button"
              aria-label={`View cart with ${itemCount} items`}
              onClick={() =>
                openBuyModal({ title: "Order your cart in the Lux Liquor app" })
              }
            >
              <ShoppingBag size={20} />
              <span>{itemCount}</span>
            </button>
          )}
          <Link href="/download" className="lux-nav-download">
            Get the app <ArrowUpRight size={18} />
          </Link>
          <button
            ref={toggle}
            className="lux-menu-toggle"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="lux-mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="lux-mobile-navigation" id="lux-mobile-navigation">
          <p>Make yourself at home.</p>
          {links.map(([href, label], i) => (
            <Link href={href} onClick={() => setOpen(false)} key={href}>
              <span>0{i + 1}</span>
              {label}
              <ArrowUpRight />
            </Link>
          ))}
          <Link
            href="/download"
            className="lux-button"
            onClick={() => setOpen(false)}
          >
            Get the app <ArrowUpRight />
          </Link>
          <small>18+ only • Enjoy responsibly.</small>
        </div>
      )}
    </header>
  );
}
