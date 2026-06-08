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

  const csv = [
    [
      "ID",
      "Customer",
      "Phone",
      "Package",
      "Amount",
      "UTR",
      "Status",
      "Created At",
    ].join(","),
    ...data.map((order) =>
      [
        order.id,
        order.customer_name,
        order.phone,
        order.package_name,
        order.amount,
        order.utr,
        order.status,
        order.created_at,
      ].join(","),
    ),
  ].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition":
        'attachment; filename="orders.csv"',
    },
  });
}