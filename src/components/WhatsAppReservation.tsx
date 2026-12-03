 "use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { reunion } from "@/lib/config";
export default function WhatsAppReservation(){
 const [form,setForm]=useState({name:"",className:"",phone:"",count:"1 orang",status:"Insya Allah hadir",note:""});
 const [error,setError]=useState("");
 function submit(e:React.FormEvent){e.preventDefault();setError("");if(!reunion.whatsapp){setError("Nomor WhatsApp panitia belum diatur. Hubungi panitia atau lengkapi NEXT_PUBLIC_PANITIA_WHATSAPP.");return}
 const msg=["RESERVASI GALAS NOCENG — SMU 13 ANGKATAN 2000","",`Nama: ${form.name}`,`Kelas/geng: ${form.className||"-"}`,`Nomor WhatsApp: ${form.phone}`,`Jumlah: ${form.count}`,`Konfirmasi: ${form.status}`,`Pesan: ${form.note||"-"}`].join("\n");
 window.open(`https://wa.me/${reunion.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
 }
 return <form className="formCard" onSubmit={submit}><h2>Reservasi Kehadiran</h2><p>Isi data singkat berikut. WhatsApp akan terbuka dengan pesan reservasi yang sudah disiapkan untuk panitia.</p>
 <div className="grid2"><div className="field"><label>Nama lengkap *</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama kamu"/></div><div className="field"><label>Kelas / geng</label><input value={form.className} onChange={e=>setForm({...form,className:e.target.value})} placeholder="Contoh: 3 IPA 1"/></div></div>
 <div className="grid2"><div className="field"><label>Nomor WhatsApp *</label><input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="08xxxxxxxxxx"/></div><div className="field"><label>Jumlah peserta</label><select value={form.count} onChange={e=>setForm({...form,count:e.target.value})}>{["1 orang","2 orang","3 orang","4 orang","5 orang atau lebih"].map(x=><option key={x}>{x}</option>)}</select></div></div>
 <div className="field"><label>Rencana kehadiran *</label><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Insya Allah hadir</option><option>Masih tentatif</option><option>Belum bisa memastikan</option></select></div>
 <div className="field"><label>Pesan untuk teman-teman</label><textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Titip salam atau pesan untuk angkatan..."/></div>
 <button className="button" type="submit"><MessageCircle size={17}/> Lanjut ke WhatsApp Panitia</button>{error&&<div className="status error">{error}</div>}
 </form>
}
