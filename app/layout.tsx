import type { Metadata, Viewport } from 'next';
import { Noto_Sans_KR, Quicksand } from 'next/font/google';
import './globals.css';

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pretendard',
  display: 'swap',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover', // iOS Safe Area 대응
};

export const metadata: Metadata = {
  title: 'YT Balance - YouTube 정보편식 분석',
  description:
    'YouTube 시청 기록을 3축(주제/관점/유형)으로 분석하여 정보 편식도를 시각화하는 웹 서비스입니다. 당신의 정보 영양소를 확인하세요!',
  keywords: ['YouTube', '정보편식', '필터버블', '시청기록분석', '정보다이어트'],
  authors: [{ name: 'YT Balance' }],
  openGraph: {
    title: 'YT Balance - YouTube 정보편식 분석',
    description: '당신의 YouTube 시청 기록, 편식하고 있나요? 최근 30개 영상으로 알아보는 정보 영양소 분석',
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YT Balance - YouTube 정보편식 분석',
    description: '당신의 YouTube 시청 기록, 편식하고 있나요?',
  },
};

import { Providers } from './providers';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} ${quicksand.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
