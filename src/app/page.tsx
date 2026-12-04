import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import ReservationForm from "@/components/ReservationForm";
import Countdown from "@/components/Countdown";
import AlumniMessageWall from "@/components/AlumniMessageWall";

const photos = [
  ["angkatan-2000.jpg", "Foto Angkatan", "Potret kebersamaan angkatan 2000"],
  ["school-court-1.jpeg", "Kegiatan Sekolah", "Momen di lapangan sekolah"],
  ["school-court-2.webp", "Kelas & Teman", "Cerita bersama teman sekelas"],
  ["school-building.webp", "Gedung & Lingkungan", "Tempat cerita kita dimulai"],
  ["memory-lane-mahogany.png", "Acara & Kenangan", "Album perjalanan GALAS NOCENG"],
];

const shortcuts = [
  ["reservation.png", "Reservasi Reuni", "Daftarkan kehadiran reuni", "/#reservasi"],
  ["gallery.png", "Galeri Kenangan", "Jelajahi foto-foto masa SMA", "/gallery"],
  ["upload.png", "Kirim Foto", "Bagikan foto kenanganmu", "/upload"],
  ["guestbook.png", "Buku Tamu", "Tulis pesan untuk teman-teman", "/#reservasi"],
  ["attendance.png", "Daftar Hadir", "Gabung dalam daftar alumni", "/#reservasi"],
];

export default function Home() {
  return <>
    <header className="siteHeader"><Nav /></header>
    <main>
      <section className="hero">
        <div className="wrap heroGrid">
          <div className="heroCopy">
            <div className="eyebrow">REUNI ANGKATAN 2000 · SMU 13 JAKARTA UTARA</div>
            <Image className="heroBrandArtwork" src="/images/galas-logo.png" alt="GALAS NOCENK — Yuk, Ketemuan Lagi! Sejak Lama Kita Sudah Berteman." width={393} height={217} priority />
            <p className="heroDesc">26 tahun berlalu, tapi cerita kita tidak pernah benar-benar selesai. Buka lagi album kenangan, sapa teman lama, dan buat cerita baru bersama.</p>
            <div className="heroFacts">
              <div className="fact"><span className="factIcon">▦</span><div><small>HARI & TANGGAL</small><strong>Sabtu, 23 Januari 2027</strong></div></div>
              <div className="fact"><span className="factIcon">⌖</span><div><small>LOKASI</small><strong><a className="venueLink" href="https://maps.app.goo.gl/gjCLPf9qbTZ3FGKq7" target="_blank" rel="noreferrer">Walking Drums Ancol ↗</a></strong></div></div>
            </div>
            <Countdown />
            <div className="actions">
              <a className="button" href="#reservasi">◎ &nbsp; Reservasi Sekarang</a>
              <a className="button ghost" href="#acara">Lihat Detail Acara →</a>
            </div>
          </div>
          <div className="heroVisual">
            <div className="tape tapeOne"></div><div className="tape tapeTwo"></div>
            <div className="heroPhotoFrame">
              <Image src="/images/angkatan-2000.jpg" alt="Foto bersama angkatan SMU 13 Jakarta Utara tahun 2000" width={3160} height={2100} priority />
            </div>
            <div className="classSeal"><small>SMU 13 JAKARTA UTARA</small><strong>ANGKATAN</strong><b>2000</b></div>
            <div className="photoNote">Satu angkatan. Banyak cerita.</div>
          </div>
        </div>
      </section>

      <section className="shortcutBand">
        <div className="wrap shortcutGrid">
          {shortcuts.map(([icon,title,desc,href]) => <Link className="shortcut" href={href} key={title}>
            <span className="shortcutIcon"><Image src={`/images/icons/${icon}`} alt="" width={42} height={42} /></span><span className="shortcutText"><b>{title}</b><small>{desc}</small></span>
          </Link>)}
        </div>
      </section>

      <section className="section gallerySection" id="gallery">
        <div className="wrap">
          <div className="galleryHead">
            <div><div className="kicker">OUR SHARED MEMORIES</div><h2 className="sectionTitle">Galeri Kenangan</h2><p className="intro">Kumpulan momen, cerita, dan keseruan kita di masa SMU 13 Jakarta Utara.</p></div>
            <Link className="textLink" href="/gallery">Lihat Semua Galeri →</Link>
          </div>
          <div className="gallery">
            {photos.map(([src,title,desc],i)=><Link className={`photo photo${i+1}`} href="/gallery" key={src}>
              <Image src={"/images/"+src} alt={title} width={900} height={650}/>
              <span><b>{title}</b><small>{desc}</small></span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className="yearbookStrip">
        <div className="wrap yearbookInner">
          <div><div className="kicker">A DIGITAL TIME CAPSULE</div><h2 className="yearbookTitle">Digital Yearbook</h2><p>Kilas balik perjalanan kita, dalam satu album kenangan digital.</p></div>
          <Link className="button ghost" href="/gallery">▤ &nbsp; Buka Yearbook Angkatan 2000</Link>
        </div>
      </section>

      <section className="eventStrip" id="acara">
        <div className="wrap eventInner">
          <div><div className="kicker">SAVE THE DATE</div><h2 className="sectionTitle">Sampai Bertemu di Reuni!</h2><p className="heroDesc">Catat tanggalnya. Lokasi reuni kita: <a className="venueLink" href="https://maps.app.goo.gl/gjCLPf9qbTZ3FGKq7" target="_blank" rel="noreferrer">Walking Drums Ancol ↗</a>.</p></div>
          <div className="eventCards">
            <div className="eventCard"><small>Tanggal Reuni</small><strong>23 Januari 2027</strong><span>Sabtu</span></div>
            <div className="eventCard"><small>Lokasi</small><strong><a className="venueLink" href="https://maps.app.goo.gl/gjCLPf9qbTZ3FGKq7" target="_blank" rel="noreferrer">Walking Drums Ancol ↗</a></strong><span>Ancol, Jakarta Utara</span></div>
          </div>
        </div>
      </section>

      <section className="paper" id="reservasi"><span id="cerita" />
        <div className="wrap storyGrid">
          <div><div className="kicker">LET'S MAKE IT HAPPEN</div><h2 className="sectionTitle">Yuk, ketemuan lagi!</h2><p className="intro">Daftarkan kehadiran melalui formulir ini. Data akan tersimpan di database reuni dan dapat dikelola oleh panitia.</p><div className="quote">“Sejak lama kita sudah berteman.”</div><p className="intro">Sabtu, 23 Januari 2027 · <a className="venueLink" href="https://maps.app.goo.gl/gjCLPf9qbTZ3FGKq7" target="_blank" rel="noreferrer">Walking Drums Ancol ↗</a></p></div>
          <ReservationForm/>
        </div>
      </section>
    </main>
    <AlumniMessageWall />
    <footer className="footer"><div className="wrap footerInner"><div><b>GALAS NOCENK</b> · SMU 13 Jakarta Utara · Angkatan 2000</div><span className="goldText">Sejak Lama Kita Sudah Berteman.</span><div><Link href="/upload">Kirim Foto</Link> · <Link href="/admin">Admin</Link></div></div></footer>
  </>;
}
