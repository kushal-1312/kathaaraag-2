import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import LogoutButton from "../../../components/admin/LogoutButton";
import OrdersTable from "../../../components/admin/OrdersTable";
import { supabase } from "@/lib/supabase";

export default async function DashboardPage() {
  const admin = await getAdminUser();
  const { data: orders } = await supabase.from("orders").select("*");

  const totalOrders = orders?.length || 0;

  const revenue =
    orders?.reduce((sum, order) => sum + (Number(order.amount) || 0), 0) || 0;

  const paymentSubmitted =
    orders?.filter((o) => o.status === "Payment Submitted").length || 0;

  const production =
    orders?.filter((o) => o.status === "In Production").length || 0;

  const delivered = orders?.filter((o) => o.status === "Delivered").length || 0;

  if (!admin) {
    redirect("/kr-control-room");
  }

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <div className="border-b border-white/10 p-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#DFBD83]">
            KathaaRaag Studio
          </h1>
          <p className="text-gray-400">Control Room</p>
        </div>

        <div className="flex gap-3 items-center">
          <a
            href="/api/orders/export"
            className="px-4 py-2 rounded-lg bg-[#DFBD83] text-black font-semibold"
          >
            Export CSV
          </a>

          <LogoutButton />
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#16161D] rounded-2xl p-6">
          <h3 className="text-gray-400">Total Orders</h3>
          <p className="text-4xl font-bold mt-2">{totalOrders}</p>
        </div>

        <div className="bg-[#16161D] rounded-2xl p-6">
          <h3 className="text-gray-400">Revenue</h3>

          <p className="text-4xl font-bold mt-2">₹{revenue}</p>
        </div>

        <div className="bg-[#16161D] rounded-2xl p-6">
          <h3 className="text-gray-400">Payment Submitted</h3>

          <p className="text-4xl font-bold mt-2">{paymentSubmitted}</p>
        </div>

        <div className="bg-[#16161D] rounded-2xl p-6">
          <h3 className="text-gray-400">In Production</h3>
          <p className="text-4xl font-bold mt-2">{production}</p>
        </div>

        <div className="bg-[#16161D] rounded-2xl p-6">
          <h3 className="text-gray-400">Delivered</h3>
          <p className="text-4xl font-bold mt-2">{delivered}</p>
        </div>
      </div>

      <div className="px-8 pb-8">
        <div className="bg-[#16161D] rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>

          <p className="text-gray-400">No orders yet.</p>
        </div>
      </div>
      <OrdersTable />
    </div>
  );
}
