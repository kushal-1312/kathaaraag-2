import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    return Response.json(
      { error: error.message },
      { status: 500 },
    );
  }

  const stats = {
    totalOrders: data.length,

    revenue: data.reduce(
      (sum, order) =>
        sum + (Number(order.amount) || 0),
      0,
    ),

    paymentSubmitted: data.filter(
      (o) =>
        o.status === "Payment Submitted",
    ).length,

    production: data.filter(
      (o) =>
        o.status === "In Production",
    ).length,

    delivered: data.filter(
      (o) =>
        o.status === "Delivered",
    ).length,
  };

  return Response.json({
    orders: data,
    stats,
  });
}