import { useState, useRef, useEffect } from 'react';

const questions = [
  {
    id: 1,
    question: '학생이 개인적인 사정을 들며 과제를 대신 해달라고 부탁합니다. 나는?',
    icon: 'ri-file-text-line',
    options: [
      { text: '학생의 어려움을 공감하며 직접 도움을 준다', score: 1 },
      { text: '다른 방법을 찾도록 조언하고 학생 스스로 하게 독려한다', score: 4 },
      { text: '단호히 거절하고 교육적 의미를 설명한다', score: 5 },
      { text: '일단 들어주되, 이후에는 안 된다고 말한다', score: 2 },
    ],
  },
  {
    id: 2,
    question: '학부모가 명절 선물로 고가의 상품권을 가져왔습니다. 나는?',
    icon: 'ri-gift-line',
    options: [
      { text: '감사히 받되, 나중에 돌려드린다', score: 2 },
      { text: '정중하게 거절하고 청렴 의무를 설명한다', score: 5 },
      { text: '학교 규정을 핑계로 받지 않는다', score: 3 },
      { text: '특별한 사정이 있으니 받아도 된다고 생각한다', score: 1 },
    ],
  },
  {
    id: 3,
    question: '시험 채점 결과, 내 실수로 학생 점수가 잘못 기록된 것을 발견했습니다. 나는?',
    icon: 'ri-survey-line',
    options: [
      { text: '점수 차이가 크지 않으면 모른 척 한다', score: 1 },
      { text: '해당 학생에게만 조용히 알려준다', score: 2 },
      { text: '즉시 관리자에게 보고하고 정정 절차를 밟는다', score: 5 },
      { text: '다음 시험에서 보완할 방법을 생각한다', score: 3 },
    ],
  },
  {
    id: 4,
    question: '동료 교사가 학생을 불공정하게 대우하는 것을 목격했습니다. 나는?',
    icon: 'ri-team-line',
    options: [
      { text: '내 일이 아니니 신경 쓰지 않는다', score: 1 },
      { text: '나중에 당사자에게 개인적으로 언급한다', score: 3 },
      { text: '즉시 담당 부서나 관리자에게 신고한다', score: 5 },
      { text: '학생들이 직접 신고하도록 유도한다', score: 2 },
    ],
  },
  {
    id: 5,
    question: '개인적으로 힘든 일이 생겼습니다. 수업 준비를 나는?',
    icon: 'ri-heart-pulse-line',
    options: [
      { text: '힘드니까 대충 해도 된다고 생각한다', score: 1 },
      { text: '기본적인 것만 준비하고 넘어간다', score: 2 },
      { text: '힘들지만 최선을 다해 준비한다', score: 5 },
      { text: '동료에게 도움을 요청해 함께 준비한다', score: 4 },
    ],
  },
];

const getResult = (total: number) => {
  const max = questions.length * 5;
  const pct = (total / max) * 100;
  if (pct >= 85) return { grade: 'S', label: '청렴 마스터', desc: '완벽한 교육 윤리 의식을 갖추셨습니다! 미래 교사의 귀감이 될 것입니다.', color: '#00E5FF' };
  if (pct >= 70) return { grade: 'A', label: '청렴 우수', desc: '높은 청렴 의식을 보유하고 있습니다. 지속적인 성장이 기대됩니다.', color: '#00FF88' };
  if (pct >= 55) return { grade: 'B', label: '청렴 노력형', desc: '기본 윤리 의식은 갖추었으나, 더 깊은 성찰이 필요합니다.', color: '#FFD700' };
  return { grade: 'C', label: '청렴 발전 필요', desc: '교육자의 윤리에 대해 더욱 깊이 배우고 실천하는 노력이 필요합니다.', color: '#BF5AF2' };
};

export default function SelfDiagnosis() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      sectionRef.current.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  const handleAnswer = (qId: number, score: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }));
    setTimeout(() => {
      if (currentQ < questions.length - 1) setCurrentQ((c) => c + 1);
    }, 400);
  };

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const answeredCount = Object.keys(answers).length;
  const result = getResult(totalScore);

  const handleSubmit = () => {
    if (answeredCount === questions.length) setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentQ(0);
  };

  return (
    <section
      id="self-diagnosis"
      ref={sectionRef}
      className="relative py-16 lg:py-32 px-4 lg:px-20 xl:px-32"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(191,90,242,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className="scroll-reveal text-center mb-10 lg:mb-16">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
          >
            <i className="ri-stethoscope-line" />
            Self-Diagnosis
          </span>
          <h2
            className="font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', lineHeight: 1.15 }}
          >
            나의 청렴 수준
            <span style={{ color: '#BF5AF2' }}> 자기진단</span>
          </h2>
          <p className="text-white/50 mx-auto text-sm lg:text-lg" style={{ maxWidth: '500px' }}>
            5가지 상황별 문항에 답하며 나의 교육 윤리 의식을 점검해보세요.
          </p>
        </div>

        {!submitted ? (
          <>
            {/* Progress */}
            <div className="scroll-reveal mb-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-white/50 text-sm">{answeredCount} / {questions.length} 완료</span>
                <span style={{ color: '#BF5AF2', fontSize: '0.875rem' }}>{Math.round((answeredCount / questions.length) * 100)}%</span>
              </div>
              <div
                className="w-full h-1.5 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(answeredCount / questions.length) * 100}%`,
                    background: 'linear-gradient(90deg, #BF5AF2, #00E5FF)',

                  }}
                />
              </div>
            </div>

            {/* Question tabs */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {questions.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQ(i)}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 cursor-pointer"
                  style={{
                    background: answers[q.id]
                      ? 'linear-gradient(135deg, #00E5FF, #BF5AF2)'
                      : currentQ === i
                      ? 'rgba(191,90,242,0.2)'
                      : 'rgba(255,255,255,0.05)',
                    border: currentQ === i ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,255,255,0.08)',
                    color: answers[q.id] ? '#05070A' : currentQ === i ? '#BF5AF2' : 'rgba(255,255,255,0.4)',
                  }}
                >
                  {answers[q.id] ? <i className="ri-check-line" /> : i + 1}
                </button>
              ))}
            </div>

            {/* Current question */}
            {questions.map((q, i) => (
              <div
                key={q.id}
                className={`transition-all duration-500 ${currentQ === i ? 'block' : 'hidden'}`}
              >
                <div
                  className="glass-card rounded-3xl p-6 lg:p-10 mb-6"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-start gap-4 lg:gap-5 mb-6 lg:mb-8">
                    <div
                      className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center rounded-2xl"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <i className={q.icon} style={{ fontSize: '1.4rem', color: '#BF5AF2' }} />
                    </div>
                    <div>
                      <div className="text-white/40 text-sm mb-1">Q{q.id}</div>
                      <p className="text-white font-semibold leading-relaxed text-sm lg:text-lg">
                        {q.question}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => handleAnswer(q.id, opt.score)}
                        className="w-full text-left px-4 py-4 lg:px-6 lg:py-5 rounded-2xl transition-all duration-300 cursor-pointer group"
                        style={{
                          background: answers[q.id] === opt.score
                            ? 'rgba(191,90,242,0.15)'
                            : 'rgba(255,255,255,0.03)',
                          border: answers[q.id] === opt.score
                            ? '1px solid rgba(255,255,255,0.25)'
                            : '1px solid rgba(255,255,255,0.07)',
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex-shrink-0 w-7 h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-xs lg:text-sm font-bold transition-all duration-300"
                            style={{
                              background: answers[q.id] === opt.score
                                ? 'rgba(191,90,242,0.3)'
                                : 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: answers[q.id] === opt.score ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
                            }}
                          >
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span
                            className="text-sm lg:text-base transition-colors duration-300 leading-snug"
                            style={{
                              color: answers[q.id] === opt.score ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                            }}
                          >
                            {opt.text}
                          </span>
                          {answers[q.id] === opt.score && (
                            <i className="ri-check-line ml-auto flex-shrink-0" style={{ color: '#BF5AF2', fontSize: '1.1rem' }} />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setCurrentQ((c) => Math.max(0, c - 1))}
                    disabled={currentQ === 0}
                    className="px-6 py-3 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 whitespace-nowrap"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: currentQ === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    <i className="ri-arrow-left-line mr-2" />이전
                  </button>
                  {currentQ < questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQ((c) => Math.min(questions.length - 1, c + 1))}
                      className="px-6 py-3 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 whitespace-nowrap"
                      style={{
                        background: 'rgba(191,90,242,0.1)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        color: 'rgba(255,255,255,0.7)',
                      }}
                    >
                      다음<i className="ri-arrow-right-line ml-2" />
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={answeredCount < questions.length}
                      className="px-8 py-3 rounded-full text-sm font-bold cursor-pointer transition-all duration-300 whitespace-nowrap hover:scale-105 disabled:opacity-40"
                      style={{
                        background: 'linear-gradient(135deg, #BF5AF2, #00E5FF)',
                        color: '#05070A',

                      }}
                    >
                      결과 확인하기
                    </button>
                  )}
                </div>
              </div>
            ))}
          </>
        ) : (
          // Result
          <div className="animate-scale-in">
            <div
              className="glass-card rounded-3xl p-7 lg:p-12 text-center"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div
                className="w-20 h-20 lg:w-28 lg:h-28 rounded-full flex items-center justify-center mx-auto mb-6 lg:mb-8"
                style={{
                  background: `rgba(${result.color === '#00E5FF' ? '0,229,255' : result.color === '#00FF88' ? '0,255,136' : result.color === '#FFD700' ? '255,215,0' : '191,90,242'},0.1)`,
                  border: `2px solid ${result.color}50`,

                }}
              >
                <span className="font-black" style={{ fontSize: '2.5rem', color: result.color }}>{result.grade}</span>
              </div>
              <div className="text-white/50 text-xs tracking-widest uppercase mb-2">청렴 진단 결과</div>
              <h3 className="font-black text-white mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: result.color, textShadow: `0 0 20px ${result.color}50` }}>
                {result.label}
              </h3>
              <p className="text-white/60 mb-6 text-sm lg:text-lg" style={{ lineHeight: 1.8 }}>{result.desc}</p>
              <div
                className="flex justify-center gap-6 py-5 mb-6 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div>
                  <div className="font-black text-2xl lg:text-3xl" style={{ color: result.color }}>{totalScore}</div>
                  <div className="text-white/40 text-sm mt-1">총점</div>
                </div>
                <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
                <div>
                  <div className="font-black text-2xl lg:text-3xl text-white">{Math.round((totalScore / (questions.length * 5)) * 100)}%</div>
                  <div className="text-white/40 text-sm mt-1">청렴 지수</div>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="px-6 lg:px-8 py-3 lg:py-4 rounded-full font-bold cursor-pointer transition-all duration-300 hover:scale-105 whitespace-nowrap text-sm lg:text-base"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.8)',
                }}
              >
                <i className="ri-restart-line mr-2" />다시 진단하기
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
