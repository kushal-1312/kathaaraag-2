import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json();

  const { error } = await supabase
    .from("orders")
    .update({
      utr: body.utr,
      status: "Payment Submitted",
    })
    .eq("id", body.orderId);

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return Response.json({
    success: true,
  });
}