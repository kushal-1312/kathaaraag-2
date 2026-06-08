"use client";
import { FormEvent, useState } from "react";

export default function ManageSamplesPage() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/samples/upload", { method: "POST", body: data });
      const result = await response.json();
      setMessage(response.ok ? "Sample uploaded. It will appear after the page refreshes." : result.error || "Upload failed.");
      if (response.ok) form.reset();
    } catch { setMessage("Upload failed. Check the integration settings."); }
    finally { setBusy(false); }
  }

  return <><section className="page-hero"><div className="shell"><div className="eyebrow">Private sample manager</div><h1>Upload selected work.</h1><p>Use this internal page to maintain a maximum of six public samples. Protect the URL and admin key.</p></div></section>
  <section className="section section-white"><div className="shell"><form className="form-card" onSubmit={submit}>
    <div className="form-grid">
      <div className="field"><label>Admin upload key</label><input name="adminKey" type="password" required /></div>
      <div className="field"><label>Display position</label><select name="position" required>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></div>
      <div className="field"><label>Title</label><input name="title" required /></div>
      <div className="field"><label>Category</label><input name="category" placeholder="Wedding, Jain, Personal..." required /></div>
      <div className="field"><label>Language</label><input name="language" required /></div>
      <div className="field"><label>Audio preview</label><input name="audio" type="file" accept="audio/mpeg,audio/mp3,audio/wav" required /></div>
      <div className="field field-full"><label>Short description</label><textarea name="description" maxLength={220} required /></div>
      <div className="field field-full"><button className="button" disabled={busy}>{busy ? "Uploading…" : "Upload sample"}</button>{message && <p className="note">{message}</p>}</div>
    </div>
  </form></div></section></>;
}
