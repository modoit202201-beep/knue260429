import { useRef, useEffect } from 'react';

const timelineItems = [
  {
    year: '2023',
    month: '03',
    title: 'KNUE 입학',
    desc: '한국교원대학교 사범대학에 입학하며 교육자의 꿈을 향한 첫 발을 내딛다.',
    icon: 'ri-building-4-line',
    color: '#00E5FF',
  },
  {
    year: '2023',
    month: '09',
    title: '청렴 교육 워크숍',
    desc: '전국 교원 양성 기관 청렴 교육 프로그램에 참가하여 교육 윤리의 중요성을 깊이 성찰.',
    icon: 'ri-shield-star-line',
    color: '#BF5AF2',
  },
  {
    year: '2024',
    month: '03',
    title: '교육 실습 1차',
    desc: '초등학교 현장 실습에서 학생과의 첫 만남. 이론이 아닌 실천으로 청렴을 체험.',
    icon: 'ri-book-open-line',
    color: '#00FF88',
  },
  {
    year: '2024',
    month: '09',
    title: '교육 봉사 활동',
    desc: '지역 취약 계층 학생을 위한 무상 교육 봉사 활동 참여. 교육의 공공성을 몸으로 실천.',
    icon: 'ri-heart-line',
    color: '#FFD700',
  },
  {
    year: '2025',
    month: '03',
    title: '교육 실습 2차',
    desc: '중학교 현장 실습을 통해 청소년과의 소통 방식과 공정한 평가의 실제를 경험.',
    icon: 'ri-graduation-cap-line',
    color: '#FF6B6B',
  },
  {
    year: '2026',
    month: '11',
    title: '교원임용시험 & 미래',
    desc: '청렴하고 따뜻한 교사로 학교 현장에 서는 그 날을 향해, 오늘도 성장합니다.',
    icon: 'ri-star-line',
    color: '#00E5FF',
  },
];

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) {
      sectionRef.current.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right').forEach((el) =>
        observer.observe(el)
      );
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-16 lg:py-32"
      style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(191,90,242,0.03) 50%, transparent 100%)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(191,90,242,0.04) 0%, transparent 70%)' }}
      />

      {/* Story Episode */}
      <div className="px-4 lg:px-20 xl:px-32 mb-16 lg:mb-32 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="scroll-reveal text-center mb-12 lg:mb-20">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
            >
              <i className="ri-quill-pen-line" />
              Story Episode
            </span>
            <h2
              className="font-black text-white mb-4"
              style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', lineHeight: 1.15 }}
            >
              청렴 실천
              <span style={{ color: '#BF5AF2' }}> 에피소드</span>
            </h2>
            <p className="text-white/50 mx-auto text-sm lg:text-lg" style={{ maxWidth: '500px' }}>
              예비 교원으로서 실제로 경험하고 성찰한 이야기를 나눕니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <div className="scroll-reveal-left">
              <div
                className="relative rounded-3xl overflow-hidden h-[200px] lg:h-[380px]"
              >
                <img
                  src="https://readdy.ai/api/search-image?query=Korean%20university%20student%20teacher%20sitting%20at%20a%20desk%20in%20a%20library%2C%20warm%20ambient%20lighting%2C%20surrounded%20by%20books%20and%20educational%20materials%2C%20thoughtful%20expression%2C%20deep%20reflection%2C%20dark%20navy%20blue%20background%20with%20subtle%20warm%20light%2C%20cinematic%20composition%2C%20realistic%20photography%2C%20studying%20ethics%20and%20education%2C%20peaceful%20contemplative%20atmosphere&width=640&height=380&seq=story-episode-knue-002&orientation=landscape"
                  alt="청렴 실천 에피소드"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(5,7,10,0.5) 0%, rgba(191,90,242,0.15) 100%)' }}
                />
              </div>
            </div>

            <div className="scroll-reveal-right flex flex-col gap-4 lg:gap-6">
              <div
                className="text-xs lg:text-sm font-semibold tracking-widest uppercase"
                style={{ color: '#BF5AF2' }}
              >
                2024년 봄 · 교육 실습 현장에서
              </div>
              <h3
                className="font-black text-white leading-tight"
                style={{ fontSize: 'clamp(1.3rem, 3vw, 2.2rem)' }}
              >
                "1점의 무게"
              </h3>
              <div className="flex flex-col gap-3 lg:gap-4 text-white/65 leading-relaxed text-sm lg:text-lg">
                <p>
                  교육 실습 중 수행평가 채점을 맡았습니다. 어느 학생의 답안지를 다시 읽다가,
                  내가 기준을 오해해 점수를 잘못 준 사실을 발견했습니다.
                </p>
                <p>
                  단 1점이었지만, 그것은 그 학생의 등급을 바꿀 수 있는 점수였습니다.
                  침묵이 훨씬 쉬운 선택이었습니다. 누구도 모를 것이었습니다.
                </p>
                <p>
                  하지만 그 1점을 덮어두는 순간, 나는 '청렴한 교사'라는 꿈을 배신하는 것이었습니다.
                  지도 교사에게 즉시 보고했고, 정정 절차가 이루어졌습니다.
                </p>
                <p>
                  그 경험은 지금도 가슴 속에 살아있습니다.
                  <strong className="text-white"> 청렴은 큰 사건이 아닌, 매일의 작은 선택에서 비롯됩니다.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Timeline */}
      <div className="relative z-10 mb-16 lg:mb-32">
        <div className="px-4 lg:px-20 xl:px-32 mb-10 lg:mb-12">
          <div className="scroll-reveal text-center">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
            >
              <i className="ri-time-line" />
              Timeline
            </span>
            <h3
              className="font-black text-white"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}
            >
              성장의 <span style={{ color: '#00E5FF' }}>여정</span>
            </h3>
          </div>
        </div>

        <div
          ref={timelineRef}
          className="horizontal-scroll overflow-x-auto pb-8"
          style={{ scrollbarColor: '#00E5FF #05070A' }}
        >
          <div className="flex gap-0 px-4 lg:px-20 xl:px-32 min-w-max relative">
            {/* Connecting line */}
            <div
              className="absolute top-20 left-0 right-0 h-px"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.4) 10%, rgba(0,229,255,0.4) 90%, transparent)',
                marginTop: '-1px',
              }}
            />
            {timelineItems.map((item, i) => (
              <div key={i} className="flex flex-col items-center" style={{ minWidth: '240px' }}>
                {/* Top: date */}
                <div
                  className="text-center mb-6"
                  style={{ height: '50px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
                >
                  {i % 2 === 0 && (
                    <div>
                      <div className="font-black text-sm" style={{ color: item.color }}>{item.year}.{item.month}</div>
                    </div>
                  )}
                </div>

                {/* Node */}
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: `${item.color}15`,
                      border: '2px solid rgba(255,255,255,0.2)',
  
                    }}
                  >
                    <i className={item.icon} style={{ fontSize: '1.2rem', color: item.color }} />
                  </div>
                </div>

                {/* Bottom: date for odd */}
                <div
                  className="text-center mt-6"
                  style={{ height: '30px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}
                >
                  {i % 2 !== 0 && (
                    <div className="font-black text-sm" style={{ color: item.color }}>{item.year}.{item.month}</div>
                  )}
                </div>

                {/* Card */}
                <div
                  className="rounded-2xl p-5 mx-3 mt-4 transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    width: '200px',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="font-bold text-white text-sm mb-2">{item.title}</div>
                  <div className="text-white/50 text-xs leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrity Essay */}
      <div className="px-4 lg:px-20 xl:px-32 mb-16 lg:mb-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="scroll-reveal text-center mb-10 lg:mb-16">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
            >
              <i className="ri-file-edit-line" />
              Essay
            </span>
            <h3
              className="font-black text-white"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}
            >
              교육 철학
              <span style={{ color: '#FFD700' }}> 에세이</span>
            </h3>
          </div>

          <blockquote
            className="scroll-reveal rounded-3xl p-6 lg:p-14 relative"
            style={{
              background: 'rgba(255,215,0,0.03)',
              border: '1px solid rgba(255,215,0,0.1)',
              borderLeft: '4px solid #FFD700',
            }}
          >
            <i
              className="ri-double-quotes-l absolute top-6 left-6 lg:top-8 lg:left-10"
              style={{ fontSize: '3rem', color: 'rgba(255,215,0,0.12)' }}
            />
            <div
              className="relative z-10 text-white/75 leading-[1.9] mb-6 text-sm lg:text-lg"
              style={{ fontFamily: "'Noto Serif KR', serif" }}
            >
              <p className="mb-5">
                교육은 단순히 지식을 전달하는 행위가 아닙니다. 그것은 한 인간의 세계관과
                가치관을 형성하는 가장 근원적인 과정입니다. 그렇기에 교사의 청렴함은
                선택이 아닌 의무입니다.
              </p>
              <p className="mb-5">
                학생들은 교과서의 내용보다 교사의 일상에서 더 많은 것을 배웁니다.
                교사가 작은 규칙 하나를 지키는 모습, 실수를 솔직하게 인정하는 용기,
                유혹 앞에서 원칙을 선택하는 태도—이 모든 것이 살아있는 교육입니다.
              </p>
              <p>
                나는 미래의 교사로서, 학생들 앞에 서는 그 순간마다 스스로에게 묻겠습니다.
                '지금 이 선택이 아이들에게 부끄럽지 않은가?'라고.
                그 물음에 언제나 당당히 대답할 수 있는 삶을 살겠습니다.
              </p>
            </div>
            <div
              className="text-right text-sm"
              style={{ color: '#FFD700' }}
            >
              — KNUE 예비 교원, 청렴 선언문 중에서
            </div>
          </blockquote>
        </div>
      </div>

      {/* Letter to Self */}
      <div className="px-4 lg:px-20 xl:px-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="scroll-reveal text-center mb-10 lg:mb-16">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
            >
              <i className="ri-mail-open-line" />
              Letter to Myself
            </span>
            <h3
              className="font-black text-white"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}
            >
              미래의 나에게
              <span style={{ color: '#FF6B6B' }}> 보내는 편지</span>
            </h3>
          </div>

          <div
            className="scroll-reveal rounded-3xl p-6 lg:p-14 relative overflow-hidden"
            style={{
              background: 'rgba(255,107,107,0.03)',
              border: '1px solid rgba(255,107,107,0.1)',
            }}
          >
            {/* Decorative lines like letter paper */}
            {Array.from({ length: 8 }).map((_, li) => (
              <div
                key={li}
                className="absolute w-full pointer-events-none"
                style={{
                  top: `${120 + li * 52}px`,
                  left: 0,
                  height: '1px',
                  background: 'rgba(255,255,255,0.03)',
                }}
              />
            ))}

            <div className="relative z-10">
              <div className="text-white/40 text-sm mb-6 lg:mb-8 font-medium" style={{ fontFamily: "'Noto Serif KR', serif" }}>
                2030년의 나에게,
              </div>
              <div
                className="text-white/70 leading-[2] mb-8 text-sm lg:text-lg"
                style={{ fontFamily: "'Noto Serif KR', serif" }}
              >
                <p className="mb-5">
                  지금 너는 교단 앞에 서 있겠지. 처음 발령받던 날의 떨림, 첫 번째 학생과
                  눈을 마주쳤던 그 순간을 아직도 기억하고 있기를 바란다.
                </p>
                <p className="mb-5">
                  오늘의 나는, 2023년 교원대 입학 이후 수없이 되물어왔다.
                  '나는 정말 청렴한 교사가 될 수 있을까?' 두렵기도 했고, 확신이 없기도 했다.
                  하지만 그 물음을 멈추지 않았다는 것이, 이미 답의 일부라고 믿는다.
                </p>
                <p className="mb-5">
                  부탁이 있어. 아무도 보지 않을 때에도 원칙을 지켜줘.
                  작은 유혹 앞에서 흔들릴 때, 오늘 이 편지를 꺼내 읽어줘.
                  그리고 기억해—학생들은 네가 생각하는 것보다 훨씬 더 많이,
                  훨씬 더 오래 너를 기억한다는 것을.
                </p>
                <p>
                  청렴은 능력보다 어렵고, 인기보다 고독하지만—그것이 가장 오래가는 교사의 유산이야.
                  부끄럽지 않은 교사로, 오늘도 잘 살아줘.
                </p>
              </div>
              <div
                className="text-right"
                style={{ color: '#FF6B6B', fontFamily: "'Noto Serif KR', serif" }}
              >
                <div className="text-sm text-white/30 mb-1">2026년 봄, KNUE에서</div>
                <div className="font-bold text-lg">— 예비 교원 올림</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
