export type Sample = {
  id: string;
  title: string;
  category: string;
  language: string;
  description: string;
  audioUrl?: string;
};

export const fallbackSamples: Sample[] = [
  { id: "1", title: "Vinayak Pujan", category: "Marwari Wedding", language: "Hindi / Marwari", description: "An auspicious opening composition for the beginning of wedding rituals." },
  { id: "2", title: "Mayra", category: "Wedding Ritual", language: "Hindi / Marwari", description: "A warm song around the bond between a sister and her maternal family." },
  { id: "3", title: "Tapasya Anumodana", category: "Jain", language: "Hindi / Gujarati", description: "A restrained composition honouring discipline, Samyam and Anumodana." },
  { id: "4", title: "Guru Vandana", category: "Devotional", language: "Hindi / Sanskrit", description: "A dignified musical offering centred on guidance and Guru Parampara." },
  { id: "5", title: "Parents’ Tribute", category: "Personal Story", language: "Hindi", description: "A family song shaped around gratitude, memories and unspoken affection." },
  { id: "6", title: "Founder Story", category: "Corporate", language: "English / Hindi", description: "An organisation’s journey expressed through music and narration." },
];

export async function getSamples(): Promise<Sample[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return fallbackSamples;

  try {
    const response = await fetch(`${url}/rest/v1/samples?select=*&order=position.asc&limit=6`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 60 },
    });
    if (!response.ok) return fallbackSamples;
    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length === 0) return fallbackSamples;
    return rows.map((row) => ({
      id: String(row.id),
      title: row.title,
      category: row.category,
      language: row.language,
      description: row.description,
      audioUrl: row.audio_url,
    }));
  } catch {
    return fallbackSamples;
  }
}
