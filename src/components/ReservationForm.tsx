"use client";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type FormState = { name: string; className: string; phone: string; count: string; shirtSize: string; status: string; note: string };
const initial: FormState = { name: "", className: "", phone: "", count: "1", shirtSize: "M", status: "Insya Allah hadir", note: "" };

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setMessage(""); setBusy(true);
    const sb = createClient();
    const { error: insertError } = await sb.from("reunion_reservations").insert({
      full_name: form.name.trim(), class_group: form.className.trim() || null,
      whatsapp: form.phone.trim(), attendee_count: Number(form.count), shirt_size: form.shirtSize,
      attendance_status: form.status, note: form.note.trim() || null,
      reservation_status: "new"
    });
    setBusy(false);
    if (insertError) {
      setError(insertError.message.includes("reunion_reservations") ? "Database reservasi belum disiapkan. Panitia perlu menjalankan SQL terbaru di Supabase." : `Reservasi belum berhasil disimpan: ${insertError.message}`);
      return;
    }
    setMessage("Terima kasih! Reservasi Anda sudah tersimpan. Panitia akan menghubungi melalui WhatsApp jika diperlukan.");
    setForm(initial);
  }
  return <form className="formCard" onSubmit={submit}>
    <h2>Reservasi Kehadiran</h2>
    <p>Isi data berikut untuk mendaftarkan kehadiran. Data akan tersimpan di database reuni dan dapat dilihat oleh panitia.</p>
    <div className="grid2">
      <div className="field"><label>Nama lengkap *</label><input required maxLength={100} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama kamu" /></div>
      <div className="field"><label>Kelas / geng</label><input maxLength={60} value={form.className} onChange={e=>setForm({...form,className:e.target.value})} placeholder="Contoh: 3 IPA 1" /></div>
    </div>
    <div className="grid2">
      <div className="field"><label>Nomor WhatsApp *</label><input required type="tel" maxLength={24} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="08xxxxxxxxxx" /></div>
      <div className="field"><label>Jumlah peserta *</label><select value={form.count} onChange={e=>setForm({...form,count:e.target.value})}>{[1,2,3,4,5,6,7,8,9,10].map(n=><option value={n} key={n}>{n} orang</option>)}</select></div>
    </div>
    <div className="field"><label>Ukuran kaos *</label><select required value={form.shirtSize} onChange={e=>setForm({...form,shirtSize:e.target.value})}>{["S","M","L","XL","2XL","3XL","4XL"].map(size=><option value={size} key={size}>{size}</option>)}</select></div>
    <div className="field"><label>Rencana kehadiran *</label><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Insya Allah hadir</option><option>Masih tentatif</option><option>Belum bisa memastikan</option></select></div>
    <div className="field"><label>Pesan untuk teman-teman</label><textarea maxLength={500} value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Titip salam atau pesan untuk angkatan..." /></div>
    <button className="button" type="submit" disabled={busy}>{busy ? "Menyimpan..." : <><Send size={16}/> Kirim Reservasi</>}</button>
    {message && <div className="status success"><CheckCircle2 size={17} style={{verticalAlign:"middle",marginRight:6}}/>{message}</div>}
    {error && <div className="status error">{error}</div>}
    <small className="reservationPrivacy">Data reservasi hanya digunakan panitia untuk pendataan dan konfirmasi reuni.</small>
  </form>;
}
