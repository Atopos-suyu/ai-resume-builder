import type { Metadata } from "next";
import { Noto_Sans_SC, Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: "向量简历 · VectorResume",
  description: "向量AI工作室成员投递用的开源 AI 简历生成器。本地优先、ATS 友好、支持岗位匹配与导出。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className={`${plusJakarta.variable} ${noto.variable} ${sourceSerif.variable} font-sans`}>{children}</body>
    </html>
  );
}
