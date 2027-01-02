'use client';
import Link from 'next/link';
import Logo from './Logo';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { CALL } from '@/lib/data';
const links = [['/', 'Home'], ['/about/', 'About'], ['/services/', 'Services'], ['/pricing/', 'Pricing'], ['/process/', 'How we work'], ['/gallery/', 'Gallery'], ['/faq/', 'FAQ'], ['/contact/', 'Contact']];
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header>
      <i className="progress" aria-hidden="true" />
      <Link href="/" className="logo"><Logo /></Link>
      <button className="menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <nav className={open ? 'open' : ''}>
        {links.map(([h, t]) => <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={path === h ? 'page' : undefined}>{t}</Link>)}
      </nav>
      <a className="btn call" href={CALL}>Call us</a>
    </header>
  );
}
