import { useRef, useEffect, useState, FormEvent } from 'react';

const sampleMessages = [
  {
    name: '김민준',
    role: '교육학과 3학년',
    message: '이렇게 깊은 성찰을 담은 청렴 선언을 읽고 많은 것을 느꼈습니다. 저도 교사가 되면 이런 마음을 잊지 않겠습니다.',
    date: '2026.04.20',
    color: '#00E5FF',
  },
  {
    name: '박서연',
    role: '사범대학 동기',
    message: '"1점의 무게" 에피소드가 너무 인상 깊었어요. 작은 용기가 진짜 청렴이라는 것을 다시 한번 깨달았습니다.',
    date: '2026.04.21',
    color: '#BF5AF2',
  },
  {
    name: '이준혁',
    role: 'KNUE 졸업생',
    message: '선배로서 이런 후배를 보면 정말 자랑스럽습니다. 교단에서도 이 마음 꼭 지켜나가세요. 응원합니다!',
    date: '2026.04.22',
    color: '#00FF88',
  },
  {
    name: '최유진',
    role: '교육봉사 동료',
    message: '함께 봉사활동을 했던 기억이 납니다. 항상 먼저 움직이고 솔선수범하는 모습이 청렴 그 자체였어요.',
    date: '2026.04.24',
    color: '#FFD700',
  },
];

export default function Guestbook() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const messageEl = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (messageEl && messageEl.value.length > 500) {
      return;
    }
    setLoading(true);
    const formData = new URLSearchParams();
    const formElements = new FormData(form);
    formElements.forEach((value, key) => {
      formData.append(key, value.toString());
    });
    try {
      await fetch('https://readdy.ai/api/form/d7nfa7o2li4t868hjuo0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      setSubmitted(true);
      form.reset();
      setCharCount(0);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="guestbook"
      ref={sectionRef}
      className="relative py-16 lg:py-32 px-4 lg:px-20 xl:px-32"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,229,255,0.05) 0%, transparent 60%)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="scroll-reveal text-center mb-12 lg:mb-20">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 lg:mb-6"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
          >
            <i className="ri-chat-smile-3-line" />
            Guestbook
          </span>
          <h2
            className="font-black text-white mb-4"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', lineHeight: 1.15 }}
          >
            방문자
            <span style={{ color: '#00E5FF' }}> 응원 메시지</span>
          </h2>
          <p className="text-white/50 mx-auto text-sm lg:text-lg" style={{ maxWidth: '500px' }}>
            청렴 선언을 읽고 느낀 점이나 응원의 말을 남겨주세요.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <div className="scroll-reveal">
            <div
              className="rounded-3xl p-5 lg:p-10"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <h3 className="font-bold text-white text-xl mb-8 flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <i className="ri-pencil-line" style={{ color: 'rgba(255,255,255,0.7)' }} />
                </div>
                메시지 남기기
              </h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.2)' }}
                  >
                    <i className="ri-check-line text-3xl" style={{ color: '#00E5FF' }} />
                  </div>
                  <div className="font-bold text-white text-xl">메시지가 전달되었습니다!</div>
                  <p className="text-white/50 text-sm leading-relaxed">따뜻한 응원 감사드립니다.<br />소중히 간직하겠습니다.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 whitespace-nowrap mt-2"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
                  >
                    또 다른 메시지 남기기
                  </button>
                </div>
              ) : (
                <form
                  data-readdy-form
                  id="integrity-guestbook-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/60 text-sm mb-2 font-medium">이름 *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="성함을 입력해주세요"
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-cyan-400/50"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm mb-2 font-medium">소속 / 역할</label>
                      <input
                        type="text"
                        name="role"
                        placeholder="예: 교육학과 학생"
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-300"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2 font-medium">이메일</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="이메일 주소 (선택)"
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-300"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-white/60 text-sm font-medium">응원 메시지 *</label>
                      <span className="text-xs" style={{ color: charCount > 450 ? '#FF6B6B' : 'rgba(255,255,255,0.3)' }}>
                        {charCount}/500
                      </span>
                    </div>
                    <textarea
                      name="message"
                      required
                      maxLength={500}
                      rows={5}
                      placeholder="청렴 선언을 읽고 느낀 점이나 응원의 말씀을 자유롭게 남겨주세요..."
                      onChange={(e) => setCharCount(e.target.value.length)}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-all duration-300 resize-none"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    />
                    {charCount > 500 && (
                      <p className="text-xs mt-1" style={{ color: '#FF6B6B' }}>500자를 초과했습니다.</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={loading || charCount > 500}
                    className="w-full py-4 rounded-xl font-bold text-base cursor-pointer transition-all duration-300 hover:scale-[1.02] whitespace-nowrap disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(135deg, #00E5FF, #0066FF)',
                      color: '#05070A',
      
                    }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-loader-4-line animate-spin" />전송 중...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-send-plane-fill" />응원 메시지 보내기
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sample messages */}
          <div className="scroll-reveal flex flex-col gap-5">
            <h3 className="font-bold text-white text-xl flex items-center gap-3 mb-2">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <i className="ri-message-3-line" style={{ color: 'rgba(255,255,255,0.7)' }} />
              </div>
              응원의 말
            </h3>
            {sampleMessages.map((msg, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 transition-all duration-300 hover:scale-[1.01]"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderLeft: '3px solid rgba(255,255,255,0.2)',
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)' }}
                  >
                    {msg.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{msg.name}</div>
                    <div className="text-white/40 text-xs">{msg.role}</div>
                  </div>
                  <div className="ml-auto text-white/30 text-xs whitespace-nowrap">{msg.date}</div>
                </div>
                <p className="text-white/65 text-sm leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
