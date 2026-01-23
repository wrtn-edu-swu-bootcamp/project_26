import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: '/privacy', label: '개인정보처리방침' },
    { href: '/terms', label: '이용약관' },
    { href: '/contact', label: '문의하기' },
  ];

  return (
    <footer className="bg-warm-black text-cream-white py-8 sm:py-10 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          {/* 로고 및 저작권 */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1 sm:mb-2">
              <span className="text-xl sm:text-2xl">⚖️</span>
              <span className="text-lg sm:text-xl font-bold font-heading">YT Balance</span>
            </div>
            <p className="text-mist-gray text-xs sm:text-sm">
              © {currentYear} YT Balance. All rights reserved.
            </p>
          </div>

          {/* 링크 */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-mist-gray hover:text-cream-white transition-colors text-xs sm:text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* 구분선 */}
        <div className="border-t border-mist-gray/20 my-6 sm:my-8" />

        {/* 하단 정보 */}
        <div className="text-center text-mist-gray text-xs sm:text-sm">
          <p>
            YouTube 시청 기록을 3축(주제/관점/유형)으로 분석하여
            <br className="sm:hidden" /> 정보 편식도를 시각화하는 서비스입니다.
          </p>
          <p className="mt-1 sm:mt-2">
            YouTube는 Google LLC의 상표입니다. 본 서비스는 YouTube와 제휴 관계가 없습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
