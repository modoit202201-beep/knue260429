import { useRef, useEffect, useState } from 'react';

const vows = [
  {
    num: '01',
    title: '학문적 정직성',
    icon: 'ri-quill-pen-line',
    content:
      '모든 학술 활동과 연구에서 표절 없이 정직하게 임하겠습니다. 지식의 생산과 전달에 있어 항상 진실을 우선으로 하며, 학문의 무결성을 지키는 것이 교육자의 첫 번째 책무임을 명심하겠습니다.',
    color: '#00E5FF',
  },
  {
    num: '02',
    title: '성적 투명성',
    icon: 'ri-survey-line',
    content:
      '공정하고 명확한 기준으로 학생을 평가하겠습니다. 성적 산출 과정을 투명하게 공개하고, 어떠한 외부 압력이나 개인적 편견 없이 오직 학생의 실력과 노력을 기반으로 공정한 평가를 실시하겠습니다.',
    color: '#BF5AF2',
  },
  {
    num: '03',
    title: '학부모와의 경계',
    icon: 'ri-team-line',
    content:
      '학부모와의 관계에서 교사로서의 적절한 직업적 경계를 유지하겠습니다. 학생의 이익을 중심에 두고, 공식 채널을 통한 소통을 원칙으로 하며, 사적인 영향력이 교육 활동에 개입되지 않도록 하겠습니다.',
    color: '#00FF88',
  },
  {
    num: '04',
    title: '금품 거절',
    icon: 'ri-hand-heart-line',
    content:
      '어떠한 형태의 금품이나 향응도 단호히 거절하겠습니다. 선물이나 금전적 혜택은 교사와 학생, 학부모 사이의 순수한 교육적 관계를 훼손합니다. 청렴한 교사만이 진정한 신뢰를 얻을 수 있습니다.',
    color: '#FFD700',
  },
  {
    num: '05',
    title: '윤리적 캠퍼스 생활',
    icon: 'ri-building-4-line',
    content:
      '학교 규정과 윤리 강령을 성실히 준수하겠습니다. 교내의 크고 작은 규칙을 솔선하여 지키며, 학교 공동체의 윤리적 문화 형성에 기여하는 구성원이 되겠습니다.',
    color: '#FF6B6B',
  },
  {
    num: '06',
    title: '책임감과 성장',
    icon: 'ri-shield-check-line',
    content:
      '교사로서의 실수를 인정하고, 지속적으로 개선하기 위해 노력하겠습니다. 완벽함보다 진솔함이 더 가치 있음을 알고, 학생 앞에서도 배움을 멈추지 않는 교사의 모습을 보이겠습니다.',
    color: '#00E5FF',
  },
];

export default function IntegrityVows() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeVow, setActiveVow] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      sectionRef.current.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="integrity-vows"
      ref={sectionRef}
      className="relative py-16 lg:py-32 px-4 lg:px-20 xl:px-32"
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,229,255,0.02) 50%, transparent 100%)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 40%, rgba(0,229,255,0.04) 0%, transparent 60%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="scroll-reveal text-center mb-12 lg:mb-20">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
          >
            <i className="ri-file-shield-2-line" />
            Integrity Vows
          </span>
          <h2
            className="font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', lineHeight: 1.15 }}
          >
            나의
            <span style={{ color: '#00E5FF' }}> 청렴 서약</span>
            서
          </h2>
          <p className="text-white/50 mx-auto text-sm lg:text-lg" style={{ maxWidth: '520px' }}>
            교육자로서 반드시 지켜야 할 여섯 가지 청렴 서약을 마음에 새깁니다.
          </p>
        </div>

        {/* Decorative oath header */}
        <div
          className="scroll-reveal glass-card rounded-3xl p-6 lg:p-10 mb-8 lg:mb-10 text-center"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <i className="ri-shield-star-fill mb-3 lg:mb-4" style={{ fontSize: '2.5rem', color: '#00E5FF', display: 'block' }} />
          <p
            className="text-white font-bold leading-relaxed text-sm lg:text-xl"
            style={{ fontFamily: "'Noto Serif KR', serif" }}
          >
            나는 대한민국 교원으로서 교육의 공공성과 청렴함을 바탕으로,<br className="hidden sm:block" />
            학생들에게 부끄럽지 않은 삶을 살 것을 이 자리에서 엄숙히 선언합니다.
          </p>
        </div>

        {/* Vow items */}
        <div className="flex flex-col gap-3">
          {vows.map((vow, i) => (
            <div
              key={vow.num}
              className="scroll-reveal"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <button
                onClick={() => setActiveVow(activeVow === i ? null : i)}
                className="w-full text-left cursor-pointer transition-all duration-400 group"
              >
                <div
                  className="rounded-2xl p-4 lg:p-6 flex items-center gap-3 lg:gap-6 transition-all duration-300"
                  style={{
                    background: activeVow === i ? `${vow.color}08` : 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {/* Neon dot bullet */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full"
                      style={{
                        background: vow.color,
                      }}
                    />
                  </div>

                  <div
                    className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-xl"
                    style={{
                      background: `${vow.color}10`,
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <i className={vow.icon} style={{ fontSize: '1.2rem', color: vow.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 lg:gap-3 flex-wrap">
                      <span
                        className="font-black text-xs lg:text-sm"
                        style={{ color: `${vow.color}80` }}
                      >
                        {vow.num}
                      </span>
                      <span className="font-bold text-white text-sm lg:text-lg group-hover:text-white transition-colors">
                        {vow.title}
                      </span>
                    </div>
                    {activeVow === i && (
                      <p
                        className="text-white/60 mt-2 lg:mt-3 leading-relaxed text-sm"
                      >
                        {vow.content}
                      </p>
                    )}
                  </div>

                  <div className="flex-shrink-0 w-7 h-7 lg:w-8 lg:h-8 flex items-center justify-center">
                    {activeVow === i
                      ? <i className="ri-arrow-up-s-line text-white/30 text-lg lg:text-xl transition-all duration-300" />
                      : <i className="ri-arrow-down-s-line text-white/30 text-lg lg:text-xl transition-all duration-300" />
                    }
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Signature block */}
        <div
          className="scroll-reveal mt-8 lg:mt-12 rounded-3xl p-6 lg:p-10 text-center"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <p className="text-white/40 text-xs tracking-widest uppercase mb-4 lg:mb-6">Declared by</p>
          <div
            className="text-2xl lg:text-3xl font-black mb-3"
            style={{
              fontFamily: "'Noto Serif KR', serif",
              background: 'linear-gradient(135deg, #00E5FF, #BF5AF2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            KNUE 예비 교원
          </div>
          <div className="text-white/30 text-sm">한국교원대학교 · 2023 — 2026</div>
        </div>
      </div>
    </section>
  );
}
