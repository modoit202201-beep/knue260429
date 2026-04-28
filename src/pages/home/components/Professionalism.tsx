import { useRef, useEffect, useState } from 'react';

const skills = [
  { label: '교육 전문성', value: 88, desc: '최신 교수법과 교육과정에 대한 심도 있는 이해' },
  { label: '청렴 의식', value: 95, desc: '투명하고 공정한 교육 실천에 대한 강한 의지' },
  { label: '소통 능력', value: 82, desc: '학생·학부모·동료와의 진심 어린 소통 역량' },
  { label: '윤리적 리더십', value: 91, desc: '학교 구성원의 귀감이 되는 모범적 행동' },
];

const values = [
  {
    icon: 'ri-fire-line',
    label: '사명감',
    en: 'Mission',
    desc: '교육은 개인의 성공을 넘어 사회 전체를 이롭게 하는 공공재입니다. 교사는 그 가치를 가장 앞에서 실현하는 사람입니다. 매일의 수업이 미래 사회를 만든다는 사명으로 교단에 섭니다.',
    color: '#FF6B6B',
    bg: 'rgba(255,107,107,0.06)',
  },
  {
    icon: 'ri-scales-3-line',
    label: '공정',
    en: 'Fairness',
    desc: '모든 학생은 평등한 교육 기회를 받을 권리가 있습니다. 성적 평가는 명확하고 공정한 기준 위에서 이루어져야 하며, 어떠한 편견이나 외부 압력도 이 원칙을 흔들 수 없습니다.',
    color: '#00E5FF',
    bg: 'rgba(0,229,255,0.06)',
  },
  {
    icon: 'ri-user-star-line',
    label: '솔선수범',
    en: 'Role Model',
    desc: '학생들은 교사의 말보다 행동에서 더 많이 배웁니다. 약속을 지키고, 실수를 인정하며, 끊임없이 성장하는 모습을 통해 삶의 태도를 직접 보여주는 교사가 되겠습니다.',
    color: '#BF5AF2',
    bg: 'rgba(191,90,242,0.06)',
  },
];

export default function Professionalism() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (!animated) setAnimated(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      sectionRef.current.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section
      id="professionalism"
      ref={sectionRef}
      className="relative py-16 lg:py-32 px-4 lg:px-20 xl:px-32"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(0,229,255,0.04) 0%, transparent 60%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="scroll-reveal text-center mb-12 lg:mb-20">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
          >
            <i className="ri-bar-chart-box-line" />
            Professionalism
          </span>
          <h2
            className="font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', lineHeight: 1.15 }}
          >
            청렴 역량
            <span style={{ color: '#00E5FF' }}> 프로파일</span>
          </h2>
          <p className="text-white/50 mx-auto text-sm lg:text-lg" style={{ maxWidth: '500px' }}>
            교육자로서 갖추어야 할 핵심 역량과 청렴 지수를 시각화했습니다.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-14 lg:mb-24">
          {skills.map((skill, i) => (
            <div
              key={skill.label}
              className="scroll-reveal glass-card rounded-2xl p-5 lg:p-8"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-white font-bold text-base lg:text-lg mb-1">{skill.label}</div>
                  <div className="text-white/40 text-xs lg:text-sm leading-relaxed">{skill.desc}</div>
                </div>
                <span
                  className="font-black text-2xl lg:text-3xl flex-shrink-0 ml-4"
                  style={{ color: '#00E5FF' }}
                >
                  {skill.value}
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: animated ? `${skill.value}%` : '0%',
                    transition: `width 1.5s ease ${i * 0.2}s`,
                    background: 'linear-gradient(90deg, #00E5FF, #0066FF)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="scroll-reveal w-full h-px mb-14 lg:mb-24"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.3), transparent)' }}
        />

        {/* Values 1x3 grid */}
        <div className="scroll-reveal text-center mb-8 lg:mb-12">
          <h3
            className="font-black text-white mb-3"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.5rem)' }}
          >
            핵심 가치관
          </h3>
          <p className="text-white/40 text-sm lg:text-base">나의 교육 철학을 이루는 세 가지 기둥</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {values.map((v, i) => (
            <div
              key={v.label}
              className="scroll-reveal rounded-3xl p-6 lg:p-8 flex flex-col gap-4 lg:gap-5 transition-all duration-500 hover:scale-[1.02] group"
              style={{
                background: v.bg,
                backdropFilter: 'blur(16px)',
                borderTop: `3px solid ${v.color}`,
                border: `1px solid ${v.color}20`,
                borderTopColor: v.color,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              <div
                className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center rounded-2xl flex-shrink-0"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <i className={v.icon} style={{ fontSize: '1.5rem', color: v.color }} />
              </div>
              <div>
                <div className="text-white/40 text-xs tracking-widest uppercase mb-1">{v.en}</div>
                <div
                  className="font-black text-xl lg:text-2xl mb-2 lg:mb-3"
                  style={{ color: v.color }}
                >
                  {v.label}
                </div>
                <p className="text-white/60 leading-relaxed text-sm">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
