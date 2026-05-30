import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Phòng, Chống Tham Nhũng – Trách Nhiệm Của Toàn Xã Hội',
  description:
    'Tìm hiểu ý nghĩa, tầm quan trọng của công tác phòng, chống tham nhũng và trách nhiệm của công dân trong công cuộc xây dựng đất nước minh bạch, bền vững.',
  keywords: 'phòng chống tham nhũng, trách nhiệm công dân, minh bạch, pháp quyền, đạo đức xã hội',
  authors: [{ name: 'PCTN Việt Nam' }],
  openGraph: {
    title: 'Phòng, Chống Tham Nhũng – Trách Nhiệm Của Toàn Xã Hội',
    description: 'Bảo vệ sự minh bạch, công bằng và phát triển bền vững của đất nước.',
    type: 'website',
    locale: 'vi_VN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
