import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "GALAS NOCENK — Sejak Lama Kita Sudah Berteman",
  description: "Digital yearbook dan reuni SMU 13 Jakarta Utara Angkatan 2000.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
