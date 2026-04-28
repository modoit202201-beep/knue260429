export default function Footer() {
  return (
    <footer
      className="relative py-10 lg:py-16 px-4 lg:px-20 xl:px-32"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.01) 50%, rgba(5,7,10,0.95) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(0,229,255,0.03) 0%, transparent 60%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top: Logo + Tagline */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10 mb-8 lg:mb-12">
          <div className="flex items-center gap-4 lg:gap-5">
            <img
              src="https://public.readdy.ai/ai/img_res/0ed8f5af-5f5d-47f0-b0ff-5433bb66185b.png"
              alt="KNUE Logo"
              className="h-10 lg:h-14 w-auto"
            />
            <div>
              <div
                className="font-black text-lg lg:text-xl tracking-widest mb-1"
                style={{ color: 'rgba(255,255,255,0.9)' }}
              >
                KNUE
              </div>
              <div className="text-white/50 text-xs lg:text-sm">한국교원대학교</div>
              <div className="text-white/30 text-xs mt-1">Korea National University of Education</div>
            </div>
          </div>

          <div className="max-w-sm">
            <p
              className="text-white/50 leading-relaxed text-xs lg:text-sm"
              style={{ fontFamily: "'Noto Serif KR', serif" }}
            >
              "아이들에게 부끄럽지 않은 교사가 되겠습니다."<br />
              청렴한 미래 교원을 양성하는 KNUE의 교육 철학을 담은 선언.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8 lg:mb-10"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }}
        />

        {/* Middle: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {[
            {
              title: '섹션',
              links: ['Hero', '자기진단', '전문성', '청렴 서약'],
              hrefs: ['#hero', '#self-diagnosis', '#professionalism', '#integrity-vows'],
            },
            {
              title: '이야기',
              links: ['청렴 에피소드', '성장 여정', '교육 에세이', '미래의 나에게'],
              hrefs: ['#story', '#story', '#story', '#story'],
            },
            {
              title: '참여',
              links: ['방명록 작성', '응원 메시지', '청렴 서약 참여'],
              hrefs: ['#guestbook', '#guestbook', '#integrity-vows'],
            },
            {
              title: 'KNUE',
              links: ['학교 소개', '사범대학', '교원임용정보'],
              hrefs: ['#hero', '#hero', '#hero'],
            },
          ].map((col) => (
            <div key={col.title}>
              <div
                className="font-bold text-sm mb-4"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                {col.title}
              </div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link, i) => (
                  <li key={link}>
                    <a
                      href={col.hrefs[i]}
                      className="text-white/40 hover:text-white/80 transition-colors duration-300 text-sm cursor-pointer whitespace-nowrap"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 lg:gap-4">
          <div className="text-white/30 text-xs text-center sm:text-left">
            © 2026 KNUE 나의 청렴 선언. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-white/30 text-xs text-center">
            <i className="ri-map-pin-line" />
            <span className="hidden sm:block">충청북도 청주시 청원구 대성로 250, 한국교원대학교</span>
            <span className="sm:hidden">한국교원대학교</span>
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: 'ri-youtube-line', label: 'YouTube' },
              { icon: 'ri-instagram-line', label: 'Instagram' },
              { icon: 'ri-global-line', label: 'Website' },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer hover:scale-110"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                <i className={s.icon} style={{ fontSize: '1rem' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Credits */}
        <div className="text-center mt-10">
          <div
            className="inline-flex items-center gap-2 text-xs px-4 py-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)' }}
          >
            <i className="ri-code-s-slash-line" style={{ color: 'rgba(255,255,255,0.4)' }} />
            Designed &amp; Built for Future Educator Branding — KNUE
          </div>
        </div>
      </div>
    </footer>
  );
}
