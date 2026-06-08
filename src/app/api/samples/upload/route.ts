import { NextResponse } from "next/server";

export const runtime = "nodejs";
console.log("URL loaded:", !!process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log("Service loaded:", !!process.env.SUPABASE_SERVICE_ROLE_KEY);
console.log("Admin loaded:", !!process.env.ADMIN_UPLOAD_KEY);

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const expectedAdminKey = process.env.ADMIN_UPLOAD_KEY;
  if (!supabaseUrl || !serviceKey || !expectedAdminKey)
    return NextResponse.json(
      { error: "Sample storage is not configured." },
      { status: 503 },
    );

  const form = await request.formData();
  if (form.get("adminKey") !== expectedAdminKey)
    return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
  const file = form.get("audio");
  if (!(file instanceof File))
    return NextResponse.json(
      { error: "Audio file is required." },
      { status: 400 },
    );
  if (file.size > 12 * 1024 * 1024)
    return NextResponse.json(
      { error: "Keep preview files below 12 MB." },
      { status: 400 },
    );

  const position = Number(form.get("position"));
  if (!Number.isInteger(position) || position < 1 || position > 6)
    return NextResponse.json(
      { error: "Position must be from 1 to 6." },
      { status: 400 },
    );
  const ext = file.name.split(".").pop()?.toLowerCase() || "mp3";
  const path = `sample-${position}-${Date.now()}.${ext}`;
  const bytes = await file.arrayBuffer();

  const upload = await fetch(
    `${supabaseUrl}/storage/v1/object/samples/${path}`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": file.type || "audio/mpeg",
        "x-upsert": "true",
      },
      body: bytes,
    },
  );
  if (!upload.ok)
    return NextResponse.json(
      { error: "Audio upload failed." },
      { status: 500 },
    );

  const audioUrl = `${supabaseUrl}/storage/v1/object/public/samples/${path}`;
  const record = {
    position,
    title: String(form.get("title") || "").trim(),
    category: String(form.get("category") || "").trim(),
    language: String(form.get("language") || "").trim(),
    description: String(form.get("description") || "").trim(),
    audio_url: audioUrl,
  };

  const save = await fetch(
    `${supabaseUrl}/rest/v1/samples?on_conflict=position`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(record),
    },
  );
  if (!save.ok)
    return NextResponse.json(
      { error: "Sample details could not be saved." },
      { status: 500 },
    );
  return NextResponse.json({ ok: true, audioUrl });
}
