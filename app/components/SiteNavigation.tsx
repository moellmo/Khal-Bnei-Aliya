"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { signOut } from "@/app/member/actions";

type Account = { loggedIn: boolean; role: string | null };

const links = [
  { href: "/", label: "Home" },
  { href: "/davening-times", label: "Davening Times" },
  { href: "/kiddush", label: "Sponsor Kiddush" },
  { href: "/membership", label: "Membership" },
  { href: "/donate", label: "Donate" },
];

export default function SiteNavigation({ account }: { account: Account }) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const accountRef = useRef<HTMLDetailsElement>(null);
  const accountLinks = [
    { href: "/member/dashboard", label: "Member Dashboard" },
    ...(account.role === "admin" ? [
      { href: "/admin", label: "Admin Dashboard" },
      { href: "/admin/accounting", label: "Accounting" },
    ] : []),
    ...(account.role === "kiddush_admin" ? [
      { href: "/admin/kiddush", label: "Kiddush Administration" },
    ] : []),
  ];
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const closeMenus = () => {
    if (menuRef.current) menuRef.current.open = false;
    if (accountRef.current) accountRef.current.open = false;
  };
  const linkClass = (href: string) => `block rounded-xl px-3 py-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b2e] ${isActive(href) ? "bg-[#1d2940] text-white" : "text-[#1d2940] hover:bg-[#f2eadc]"}`;
  const accountItems = accountLinks.map(({ href, label }) => (
    <Link key={href} href={href} onClick={closeMenus} className={linkClass(href)} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
  ));
  const signOutForm = (
    <form action={signOut}>
      <button type="submit" onClick={closeMenus} className="w-full rounded-xl px-3 py-3 text-left text-sm font-bold text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-[#8b6b2e]">Sign Out</button>
    </form>
  );

  return (
    <header className="relative z-30 border-b border-[#ddd4c2] bg-[#f7f3ea] print:hidden" onKeyDown={(event) => {
      if (event.key === "Escape") {
        const openMenu = menuRef.current?.open ? menuRef.current : accountRef.current?.open ? accountRef.current : null;
        closeMenus();
        openMenu?.querySelector("summary")?.focus();
      }
    }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
        <Link href="/" onClick={closeMenus} aria-label="Khal Bnei Aliya home" className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-[#8b6b2e]">
          <Image src="/kba-logo.png" alt="" width={688} height={504} sizes="(min-width: 1024px) 112px, (min-width: 640px) 56px, 48px" className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-1.5 sm:h-14 sm:w-14 lg:h-20 lg:w-28" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b6b2e] sm:text-xs">Khal Bnei Aliya</p>
            <p lang="he" dir="rtl" className="mt-1 whitespace-nowrap text-xl font-black text-[#1d2940]">קהל בני עליה</p>
          </div>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {links.map(({ href, label }) => <Link key={href} href={href} className={linkClass(href)} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}
          {account.loggedIn ? (
            <details key={pathname} ref={accountRef} className="relative ml-2">
              <summary className="cursor-pointer list-none rounded-full border border-[#cbbd9d] bg-white px-5 py-3 text-sm font-bold text-[#1d2940] focus-visible:outline-2 focus-visible:outline-[#8b6b2e]">My Account <span aria-hidden="true">▾</span></summary>
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#e3d9c7] bg-white p-2 shadow-xl">{accountItems}{signOutForm}</div>
            </details>
          ) : <Link href="/login" className="ml-2 rounded-full bg-[#8b6b2e] px-5 py-3 text-sm font-bold text-white hover:bg-[#745822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b2e]">Log In</Link>}
        </nav>
        <details key={pathname} ref={menuRef} className="xl:hidden">
          <summary className="cursor-pointer list-none rounded-full bg-[#1d2940] px-4 py-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b2e]">Menu <span aria-hidden="true">▾</span></summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-4 top-full mt-2 max-h-[75dvh] overflow-y-auto rounded-2xl border border-[#e3d9c7] bg-white p-3 shadow-xl sm:left-auto sm:w-80">
            {links.map(({ href, label }) => <Link key={href} href={href} onClick={closeMenus} className={linkClass(href)} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}
            <div className="mt-2 border-t border-[#e3d9c7] pt-2">
              {account.loggedIn ? <>{accountItems}{signOutForm}</> : <Link href="/login" onClick={closeMenus} className={linkClass("/login")} aria-current={pathname === "/login" ? "page" : undefined}>Log In</Link>}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
