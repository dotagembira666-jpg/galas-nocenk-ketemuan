"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type WallMessage = { id: string; full_name: string; message: string; created_at: string };

export default function AlumniMessageWall() {
  const [messages, setMessages] = useState<WallMessage[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let active = true;
    async function loadMessages() {
      const sb = createClient();
      const { data, error } = await sb.from("reunion_message_wall").select("id,full_name,message,created_at").order("created_at", { ascending: false }).limit(30);
      if (active && !error) setMessages((data ?? []).filter((item: WallMessage) => item.message?.trim()));
      if (active) setLoaded(true);
    }
    loadMessages();
    return () => { active = false; };
  }, []);

  if (!loaded || messages.length === 0) return null;
  const loopMessages = [...messages, ...messages];
  return <section className="messageWall" aria-label="Pesan alumni GALAS NOCENG">
    <div className="wrap messageWallHead"><div className="kicker">A LITTLE NOTE FROM OUR FRIENDS</div><h2>Salam & Cerita Alumni</h2><p>Pesan hangat dari teman-teman angkatan 2000.</p></div>
    <div className="messageWallViewport">
      <div className="messageWallTrack">
        {loopMessages.map((item, index) => <article className="messageWallCard" key={`${item.id}-${index}`}>
          <div className="messageWallIcon"><MessageCircle size={17}/></div>
          <div className="messageWallCopy"><strong>{item.full_name}</strong><p>{item.message}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
