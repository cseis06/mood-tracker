"use client";

import Link from "next/link";
import { CalendarDays, Home, PieChart } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const LinkBtn = (
    { href, icon, label }: { href: string; icon: React.ReactNode; label: string }
  ) => (
    <Link href={href} className={`chip flex items-center gap-2 ${pathname === href ? "bg-white" : "bg-white/70"}`}>
      {icon}
      <span className="text-sm">{label}</span>
    </Link>
  );

  return (
    <div className="flex gap-2">
      <LinkBtn href="/" icon={<Home size={16} />} label="Hoy" />
      <LinkBtn href="/calendar" icon={<CalendarDays size={16} />} label="Calendario" />
      <LinkBtn href="/stats" icon={<PieChart size={16} />} label="Stats" />
    </div>
  );
}
