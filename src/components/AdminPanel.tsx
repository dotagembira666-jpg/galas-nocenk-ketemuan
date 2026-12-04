
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Photo = {
  id: string;
  title: string;
  caption: string | null;
  category: string;
  storage_path: string;
  uploader_name: string;
  created_at: string;
};

type Reservation = {
  id: string;
  full_name: string;
  class_group: string | null;
  whatsapp: string;
  attendee_count: number;
  shirt_size?: string | null;
  attendance_status: string;
  note: string | null;
  reservation_status: string;
  message_public?: boolean;
  created_at: string;
};

export default function AdminPanel({
  mode,
}: {
  mode: "login" | "moderate";
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<(Photo & { imageUrl?: string })[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const sb = createClient();

  const primaryButton: React.CSSProperties = {
    backgroundColor: "#42151E",
    color: "#FFFFFF",
    border: "1px solid #42151E",
    fontWeight: 700,
    opacity: 1,
    borderRadius: 12,
    padding: "12px 20px",
    cursor: "pointer",
  };

  const goldButton: React.CSSProperties = {
    backgroundColor: "#E9BE50",
    color: "#351019",
    border: "1px solid #C99D35",
    fontWeight: 700,
    opacity: 1,
    borderRadius: 12,
    padding: "12px 20px",
    cursor: "pointer",
  };

  const disabledButton: React.CSSProperties = {
    backgroundColor: "#E8DCCB",
    color: "#725D50",
    border: "1px solid #CBB99F",
    fontWeight: 700,
    opacity: 1,
    borderRadius: 12,
    padding: "12px 20px",
    cursor: "not-allowed",
  };

  async function load() {
    setBusy(true);
    setMsg("");

    try {
      const [photosResult, reservationResult] = await Promise.all([
        sb
          .from("gallery_photos")
          .select("*")
          .eq("status", "pending")
          .order("created_at", { ascending: true }),

        sb
          .from("reunion_reservations")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (photosResult.error) {
        setMsg(photosResult.error.message);
      } else {
        const pending = photosResult.data ?? [];

        const withUrls = await Promise.all(
          pending.map(async (p: any) => {
            const { data: link, error: linkError } = await sb.storage
              .from("reunion-gallery")
              .createSignedUrl(p.storage_path, 15 * 60);

            if (linkError) throw linkError;

            return {
              ...p,
              imageUrl: link.signedUrl,
            };
          })
        );

        setRows(withUrls);
      }

      if (reservationResult.error) {
        setMsg(reservationResult.error.message);
      } else {
        setReservations(reservationResult.data ?? []);
      }
    } catch (error) {
      setMsg(
        error instanceof Error
          ? error.message
          : "Gagal memuat data."
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (mode === "moderate") {
      load();
    }
  }, [mode]);

  function downloadReservations() {
    const headers = [
      "Nama",
      "Nomor WhatsApp",
      "Jumlah Kehadiran",
      "Ukuran Kaos",
      "Kelas / Geng",
      "Status Kehadiran",
      "Status Reservasi",
      "Tanggal Daftar",
    ];

    const escapeCsv = (value: unknown) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const lines = [
      headers,
      ...reservations.map((r) => [
        r.full_name,
        r.whatsapp,
        r.attendee_count,
        r.shirt_size || "",
        r.class_group || "",
        r.attendance_status || "",
        r.reservation_status || "",
        new Date(r.created_at).toLocaleString("id-ID"),
      ]),
    ].map((row) => row.map(escapeCsv).join(","));

    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `data-reservasi-galas-noceng-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);

    const { error } = await sb.auth.signInWithPassword({
      email,
      password,
    });

    setBusy(false);

    if (error) {
      setMsg(error.message);
    } else {
      window.location.reload();
    }
  }

  async function action(id: string, approve: boolean) {
    setBusy(true);

    const { error } = await sb
      .from("gallery_photos")
      .update({
        status: approve ? "approved" : "rejected",
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", id);

    setBusy(false);

    if (error) {
      setMsg(error.message);
    } else {
      setMsg(
        approve
          ? "Foto dipublikasikan."
          : "Foto ditolak."
      );
      load();
    }
  }

  if (mode === "login") {
    return (
      <form onSubmit={login}>
        <div className="field">
          <label>Email admin</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="button"
          disabled={busy}
          style={busy ? disabledButton : primaryButton}
        >
          {busy ? "Memproses..." : "Masuk"}
        </button>

        {msg && <p className="status error">{msg}</p>}
      </form>
    );
  }

  return (
    <div>
      {/* DATA RESERVASI */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 15,
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#351019",
          }}
        >
          Data Reservasi ({reservations.length})
        </h2>

        <div
          style={{
            display: "flex",
            gap: 9,
            flexWrap: "wrap",
          }}
        >
          <button
            className="button"
            onClick={downloadReservations}
            disabled={reservations.length === 0}
            style={
              reservations.length === 0
                ? disabledButton
                : primaryButton
            }
          >
            Download Data (CSV)
          </button>

          <button
            className="button"
            onClick={load}
            disabled={busy}
            style={busy ? disabledButton : goldButton}
          >
            {busy ? "Memuat..." : "Refresh Data"}
          </button>
        </div>
      </div>

      {msg && <div className="notice">{msg}</div>}

      {reservations.length === 0 ? (
        <p className="intro">Belum ada reservasi yang masuk.</p>
      ) : (
        <div className="adminTableWrap">
          <table className="adminTable">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kelas / Geng</th>
                <th>WhatsApp</th>
                <th>Peserta</th>
                <th>Ukuran Kaos</th>
                <th>Konfirmasi</th>
                <th>Waktu daftar</th>
                <th>Status panitia</th>
              </tr>
            </thead>

            <tbody>
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.full_name}</strong>

                    {r.note && (
                      <>
                        <div className="muted">{r.note}</div>

                        <label className="messagePublishToggle">
                          <input
                            type="checkbox"
                            checked={!!r.message_public}
                            disabled={busy}
                            onChange={async (e) => {
                              const next = e.target.checked;
                              setBusy(true);

                              const { error } = await sb
                                .from("reunion_reservations")
                                .update({ message_public: next })
                                .eq("id", r.id);

                              setBusy(false);

                              if (error) {
                                setMsg(error.message);
                              } else {
                                setReservations((prev) =>
                                  prev.map((x) =>
                                    x.id === r.id
                                      ? {
                                          ...x,
                                          message_public: next,
                                        }
                                      : x
                                  )
                                );
                              }
                            }}
                          />
                          Tampilkan di Message Wall
                        </label>
                      </>
                    )}
                  </td>

                  <td>{r.class_group || "—"}</td>

                  <td>
                    <a
                      href={`https://wa.me/${r.whatsapp.replace(
                        /[^0-9]/g,
                        ""
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {r.whatsapp}
                    </a>
                  </td>

                  <td>{r.attendee_count}</td>
                  <td>{r.shirt_size || "—"}</td>
                  <td>{r.attendance_status}</td>

                  <td>
                    {new Date(r.created_at).toLocaleString("id-ID")}
                  </td>

                  <td>
                    <select
                      aria-label={`Status reservasi ${r.full_name}`}
                      value={r.reservation_status}
                      disabled={busy}
                      onChange={async (e) => {
                        const nextStatus = e.target.value;
                        setBusy(true);

                        const { error } = await sb
                          .from("reunion_reservations")
                          .update({
                            reservation_status: nextStatus,
                          })
                          .eq("id", r.id);

                        setBusy(false);

                        if (error) {
                          setMsg(error.message);
                        } else {
                          setReservations((prev) =>
                            prev.map((x) =>
                              x.id === r.id
                                ? {
                                    ...x,
                                    reservation_status: nextStatus,
                                  }
                                : x
                            )
                          );
                        }
                      }}
                    >
                      <option value="new">Baru</option>
                      <option value="contacted">Sudah dihubungi</option>
                      <option value="confirmed">Terkonfirmasi</option>
                      <option value="cancelled">Batal</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODERASI FOTO */}
      <div style={{ marginTop: 38 }}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#351019",
          }}
        >
          Kiriman foto menunggu ({rows.length})
        </h2>

        {rows.length === 0 ? (
          <p className="intro">
            Tidak ada foto yang menunggu moderasi.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 18 }}>
            {rows.map((p) => (
              <div
                key={p.id}
                className="formCard moderationCard"
              >
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  style={{
                    width: "100%",
                    maxHeight: 200,
                    objectFit: "cover",
                  }}
                />

                <div>
                  <h3 style={{ margin: "0 0 7px" }}>
                    {p.title}
                  </h3>

                  <p>
                    Pengirim: {p.uploader_name} · {p.category}
                  </p>

                  {p.caption && <p>{p.caption}</p>}

                  <div
                    style={{
                      display: "flex",
                      gap: 9,
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      className="button"
                      disabled={busy}
                      style={busy ? disabledButton : primaryButton}
                      onClick={() => action(p.id, true)}
                    >
                      Setujui & Publikasikan
                    </button>

                    <button
                      className="button"
                      disabled={busy}
                      style={busy ? disabledButton : goldButton}
                      onClick={() => action(p.id, false)}
                    >
                      Tolak
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* LOGOUT */}
      <button
        className="button"
        style={{
          ...primaryButton,
          marginTop: 25,
        }}
        onClick={async () => {
          await sb.auth.signOut();
          window.location.reload();
        }}
      >
        Keluar
      </button>
    </div>
  );
}
