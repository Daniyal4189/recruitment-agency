"use client";
import { Menu, X } from "lucide-react";
import { useRef, useEffect } from "react";
export default function Navigation({
  brand,
  children,
}: {
  brand: React.ReactNode;
  children: React.ReactNode;
}) {
  const drawer = useRef<HTMLDialogElement>(null),
    bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () =>
      bar.current?.classList.toggle("shadow-md", window.scrollY > 16);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      ref={bar}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg border-b border-brand-100 transition-shadow"
    >
      <div className="wrap flex justify-between items-center gap-3 min-h-[82px] text-base font-extrabold">
        {brand}
        <nav className="hidden xl:flex gap-4 items-center">{children}</nav>
        <button
          className="xl:hidden p-3"
          aria-label="Open menu"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog
        ref={drawer}
        aria-label="Navigation"
        className="ml-auto h-dvh max-h-none w-80 p-6 backdrop:bg-brand-900/50"
      >
        <button
          aria-label="Close menu"
          className="ml-auto flex p-3"
          onClick={() => drawer.current?.close()}
        >
          <X />
        </button>
        <nav
          className="grid gap-6 mt-8"
          onClick={() => drawer.current?.close()}
        >
          {children}
        </nav>
      </dialog>
    </header>
  );
}
