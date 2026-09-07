import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#ddd4c2] bg-[#f7f3ea] text-[#1d2940] print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div><p className="font-bold">Khal Bnei Aliya</p><p className="mt-1 text-slate-600">215 Main Ave · Passaic, NJ 07055</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 font-semibold">
          <Link href="/davening-times" className="py-2 hover:underline">Davening Times</Link>
          <Link href="/#hall-request" className="py-2 hover:underline">Reserve the Hall</Link>
          <a href="mailto:khalbneialiyah@gmail.com" className="py-2 hover:underline">Contact Us</a>
        </nav>
      </div>
    </footer>
  );
}
