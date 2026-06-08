import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("BODY:", body);

    console.log("Received:", body);
    console.log("INSERTING:", {
  customer_name: body.customer_name,
  phone: body.phone,
  occasion: body.occasion,
  language: body.language,
  story: body.story,
  package_name: body.package_name,
  amount: body.amount,
});

    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name: body.customer_name,
          phone: body.phone,
          occasion: body.occasion,
          language: body.language,
          story: body.story,
          package_name: body.package_name,
          amount: body.amount,
        },
      ])
      .select()
      .single();

    console.log("Supabase data:", data);
    console.log("Supabase error:", error);

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data);
  } catch (err) {
    console.error(err);

    return Response.json({ error: "Server Error" }, { status: 500 });
  }
}
