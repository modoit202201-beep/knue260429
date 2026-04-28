import { useEffect, useRef } from 'react';
import KnueBgCanvas from './KnueBgCanvas';

const floatingIcons = [
  { icon: 'ri-book-open-line', top: '15%', left: '8%', delay: '0s', size: '2.2rem', color: '#4AB8FF' },
  { icon: 'ri-graduation-cap-line', top: '70%', left: '5%', delay: '1.5s', size: '2.8rem', color: '#7EC8FF' },
  { icon: 'ri-award-line', top: '30%', right: '6%', delay: '0.8s', size: '2.4rem', color: '#4AB8FF' },
  { icon: 'ri-heart-line', top: '75%', right: '8%', delay: '2s', size: '2rem', color: '#A0D8FF' },
  { icon: 'ri-shield-star-line', top: '50%', left: '3%', delay: '1s', size: '2.6rem', color: '#60C8FF' },
  { icon: 'ri-lightbulb-line', top: '20%', right: '12%', delay: '3s', size: '2rem', color: '#90D4FF' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    setTimeout(() => {
      el.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach((node) => {
        node.classList.add('visible');
      });
    }, 100);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #06091A 0%, #0A1030 40%, #130828 100%)',
      }}
    >
      {/* KNUE Geometric Canvas Background */}
      <KnueBgCanvas />

      {/* Overlay: 텍스트 가독성 + 왼쪽 강화 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(6,9,26,0.82) 0%, rgba(6,9,26,0.55) 45%, rgba(6,9,26,0.18) 100%)',
        }}
      />

      {/* Floating icons - hidden on mobile */}
      {floatingIcons.map((item, i) => (
        <div
          key={i}
          className={`absolute pointer-events-none hidden lg:block ${i % 2 === 0 ? 'animate-float' : 'animate-float2'}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
          }}
        >
          <div
            className="flex items-center justify-center rounded-2xl"
            style={{
              width: '60px', height: '60px',
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <i className={item.icon} style={{ fontSize: item.size, color: item.color, opacity: 0.7 }} />
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 w-full px-5 lg:px-20 xl:px-32 pt-28 pb-16 lg:py-32 flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
        {/* Left: Profile Image */}
        <div className="scroll-reveal-left flex-shrink-0 relative" style={{ animationDelay: '0.2s' }}>
          {/* Main image container */}
          <div
            className="relative rounded-3xl overflow-hidden w-[240px] h-[310px] lg:w-[340px] lg:h-[450px]"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <img
              src="https://static.readdy.ai/image/53d91c25cf69878cff5dc4dff9406378/4ae255be29824899ac087431104926bf.png"
              alt="스타 교사 프로필"
              className="w-full h-full object-cover object-top"
            />

            {/* Bottom vignette + gradient */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(to top, rgba(5,7,10,0.85) 0%, rgba(5,7,10,0.3) 40%, transparent 70%)
                `,
              }}
            />

            {/* Premium badge */}
            <div
              className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 rounded-xl lg:rounded-2xl p-3 lg:p-4"
              style={{
                background: 'rgba(5,7,10,0.85)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
                <div className="text-white/40 text-[10px] lg:text-xs tracking-[0.2em] uppercase font-medium">KNUE 사범대학</div>
              </div>
              <div className="text-white font-bold text-sm lg:text-lg tracking-tight">예비 교원 · 청렴 선언</div>
              <div className="flex items-center gap-2 mt-1.5">
                <div
                  className="h-px flex-1"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                />
                <div
                  className="text-[10px] lg:text-xs font-semibold tracking-wide"
                  style={{ color: 'rgba(255,255,255,0.7)' }}
                >
                  2023 – 2026
                </div>
                <div
                  className="h-px flex-1"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Typography */}
        <div className="flex-1 flex flex-col gap-6 lg:gap-8 w-full">
          <div className="scroll-reveal" style={{ animationDelay: '0.1s' }}>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              <i className="ri-shield-star-fill text-sm" />
              My Integrity Declaration
            </span>
          </div>

          <h1
            className="scroll-reveal font-black leading-tight text-white"
            style={{
              fontSize: 'clamp(2rem, 5.5vw, 6rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              animationDelay: '0.2s',
            }}
          >
            <span
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #A0F0FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              아이들에게
            </span>
            <span
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #00B4FF 0%, #0066FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: 'none',
              }}
            >
              부끄럽지 않은
            </span>
            <span
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #E0CCFF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              교사가 되겠습니다.
            </span>
          </h1>

          <p
            className="scroll-reveal text-white/60 leading-relaxed"
            style={{ fontSize: 'clamp(0.95rem, 2vw, 1.25rem)', maxWidth: '560px', animationDelay: '0.35s' }}
          >
            미래 교육자로서 공정함과 진실성을 기반으로, 학생들의 삶에 긍정적인 변화를 이끌어 내는
            <strong className="text-white/90"> 청렴한 교사</strong>의 길을 걷겠습니다.
          </p>

          <div className="scroll-reveal flex flex-wrap gap-3 lg:gap-4" style={{ animationDelay: '0.5s' }}>
            <a
              href="#self-diagnosis"
              className="px-6 lg:px-8 py-3 lg:py-4 rounded-full font-bold text-sm lg:text-base tracking-wide cursor-pointer whitespace-nowrap transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #0099EE, #0055DD)',
                color: '#FFFFFF',
                boxShadow: 'none',
              }}
            >
              자기진단 시작하기
            </a>
            <a
              href="#integrity-vows"
              className="px-6 lg:px-8 py-3 lg:py-4 rounded-full font-bold text-sm lg:text-base tracking-wide cursor-pointer whitespace-nowrap transition-all duration-300 hover:scale-105"
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'rgba(255,255,255,0.8)',
              }}
            >
              청렴 서약 보기
            </a>
          </div>

          {/* Stats bar */}
          <div
            className="scroll-reveal flex flex-wrap gap-5 lg:gap-6 pt-4"
            style={{ animationDelay: '0.6s', borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {[
              { value: '6', label: '청렴 서약 항목', color: '#4AB8FF' },
              { value: '5', label: '자기진단 문항', color: '#7EC8FF' },
              { value: '2026', label: '임용 목표', color: '#A0D8FF' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <div
                  className="text-2xl lg:text-3xl font-black"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div
          className="w-px h-12"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.3), transparent)' }}
        />
      </div>
    </section>
  );
}
