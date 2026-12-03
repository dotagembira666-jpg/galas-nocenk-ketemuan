
import Link from "next/link";
import Nav from "@/components/Nav";
import GalleryLightbox from "@/components/GalleryLightbox";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const archive = [
  ["angkatan-2000.jpg", "Foto Angkatan", "Foto bersama GALAS NOCENG angkatan 2000"],
  ["school-building.webp", "Gedung SMU 13", "Sekolah tempat cerita kita dimulai"],
  ["school-court-1.jpeg", "Lapangan Sekolah", "Tempat berkumpul dan beraktivitas"],
  ["school-court-2.webp", "Suasana Sekolah", "Potongan suasana halaman sekolah"],
  ["memory-lane-mahogany.png", "Yearbook Rewind", "Kolase kenangan dari arsip angkatan"],
];

export default async function Gallery() {
  let rows: any[] = [];
  let error = "";

  try {
    const sb = await createClient();

    const { data, error: e } = await sb
      .from("gallery_photos")
      .select("id,title,caption,category,storage_path,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(100);

    if (e) throw e;

    const approved = data ?? [];

    const signed = await Promise.all(
      approved.map(async (p: any) => {
        const { data: link, error: linkError } = await sb.storage
          .from("reunion-gallery")
          .createSignedUrl(p.storage_path, 60 * 60);

        if (linkError) throw linkError;

        return {
          ...p,
          imageUrl: link.signedUrl,
        };
      })
    );

    rows = signed;
  } catch (e: any) {
    error = e.message;
  }

  const archivePhotos = archive.map(([src, title, alt]) => ({
    id: src,
    src: "/images/" + src,
    title,
    alt,
  }));

  const alumniPhotos = rows.map((p: any) => ({
    id: p.id,
    src: p.imageUrl,
    title: p.title + (p.category ? ` · ${p.category}` : ""),
    alt: p.caption || p.title,
  }));

  return (
    <>
      <header>
        <Nav />
      </header>

      <div className="pageHero">
        <div className="wrap">
          <div className="kicker">THE YEARBOOK ARCHIVE</div>
          <h1>Galeri Kenangan</h1>
          <p className="heroDesc">
            Foto-foto lama yang menyimpan cerita kita. Semua kiriman alumni
            akan tampil setelah disetujui panitia.
          </p>
        </div>
      </div>

      <section className="paper">
        <div className="wrap">
          <div style={{ marginBottom: 24 }}>
            <Link className="button" href="/upload">
              + Kirim Foto Kenangan
            </Link>
          </div>

          <h2 className="sectionTitle" style={{ fontSize: 32 }}>
            Arsip Kenangan
          </h2>

          <GalleryLightbox photos={archivePhotos} />

          <h2
            className="sectionTitle"
            style={{ fontSize: 32, marginTop: 52 }}
          >
            Kiriman Alumni
          </h2>

          {error ? (
            <div className="notice">
              Galeri kiriman alumni belum terhubung ke database. Jalankan
              konfigurasi Supabase sesuai README untuk mengaktifkan upload
              dan moderasi.
            </div>
          ) : rows.length === 0 ? (
            <p className="intro">
              Belum ada foto alumni yang disetujui. Jadilah yang pertama
              mengirim kenangan!
            </p>
          ) : (
            <GalleryLightbox photos={alumniPhotos} />
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footerInner">
          GALAS NOCENG · Angkatan 2000
          <Link href="/">Kembali ke beranda</Link>
        </div>
      </footer>
    </>
  );
}
