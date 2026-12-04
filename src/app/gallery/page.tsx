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

export default async function GalleryPage() {
  let alumniPhotos: { id: string; src: string; title: string; alt: string }[] = [];
  let errorMessage = "";

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_photos")
      .select("id,title,caption,category,storage_path,created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw error;

    const approved = data ?? [];
    alumniPhotos = await Promise.all(
      approved.map(async (photo) => {
        const { data: signed, error: signedError } = await supabase.storage
          .from("reunion-gallery")
          .createSignedUrl(photo.storage_path, 60 * 60);

        if (signedError) throw signedError;

        return {
          id: photo.id,
          src: signed.signedUrl,
          title: photo.title + (photo.category ? ` · ${photo.category}` : ""),
          alt: photo.caption || photo.title,
        };
      })
    );
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Terjadi kesalahan saat memuat galeri.";
  }

  const archivePhotos = archive.map(([src, title, alt]) => ({
    id: src,
    src: `/images/${src}`,
    title,
    alt,
  }));

  return (
    <>
      <header className="siteHeader"><Nav /></header>
      <main>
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
              <Link className="button" href="/upload">+ Kirim Foto Kenangan</Link>
            </div>

            <h2 className="sectionTitle" style={{ fontSize: 32 }}>Arsip Kenangan</h2>
            <GalleryLightbox photos={archivePhotos} />

            <h2 className="sectionTitle" style={{ fontSize: 32, marginTop: 52 }}>
              Kiriman Alumni
            </h2>

            {errorMessage ? (
              <div className="notice">
                Galeri kiriman alumni belum dapat dimuat. {errorMessage}
              </div>
            ) : alumniPhotos.length === 0 ? (
              <p className="intro">
                Belum ada foto alumni yang disetujui. Jadilah yang pertama mengirim kenangan!
              </p>
            ) : (
              <GalleryLightbox photos={alumniPhotos} />
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footerInner">
          GALAS NOCENG · Angkatan 2000
          <Link href="/">Kembali ke beranda</Link>
        </div>
      </footer>
    </>
  );
}
