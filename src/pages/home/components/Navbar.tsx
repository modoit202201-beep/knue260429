import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '자기진단', href: '#self-diagnosis' },
    { label: '전문성', href: '#professionalism' },
    { label: '청렴 서약', href: '#integrity-vows' },
    { label: '에피소드', href: '#story' },
    { label: '방명록', href: '#guestbook' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(5, 7, 10, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
      }}
    >
      <div className="flex items-center justify-between px-4 lg:px-16 py-4 lg:py-5">
        <a href="#hero" className="flex items-center gap-3 cursor-pointer">
          <img
            src="https://public.readdy.ai/ai/img_res/0ed8f5af-5f5d-47f0-b0ff-5433bb66185b.png"
            alt="KNUE Logo"
            className="h-10 w-auto"
          />
          <div>
            <span
              className="text-base font-bold tracking-widest"
              style={{ color: 'rgba(255,255,255,0.9)' }}
            >
              KNUE
            </span>
            <div className="text-white/40 text-xs tracking-wider">한국교원대학교</div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/60 hover:text-white transition-all duration-300 text-sm font-medium tracking-wide cursor-pointer whitespace-nowrap relative group"
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                style={{ background: 'linear-gradient(90deg, #00E5FF, #BF5AF2)' }}
              />
            </a>
          ))}
          <a
            href="#guestbook"
            className="px-5 py-2 rounded-full text-sm font-semibold tracking-wide cursor-pointer whitespace-nowrap transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            청렴 서약 참여
          </a>
        </div>

        <button
          className="md:hidden text-white/70 w-10 h-10 flex items-center justify-center cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`ri-${menuOpen ? 'close' : 'menu-3'}-line text-2xl`} />
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden px-4 pb-6 flex flex-col gap-4"
          style={{ background: 'rgba(5, 7, 10, 0.98)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/70 hover:text-white transition-colors duration-300 text-base font-medium cursor-pointer py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
