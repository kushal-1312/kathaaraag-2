"use client";

import { useEffect, useMemo, useState } from "react";

export default function OrdersTable() {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  async function updateStatus(orderId: number, status: string) {
    const response = await fetch("/api/orders/update-status", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        status,
      }),
    });

    if (!response.ok) {
      alert("Update failed");
      return;
    }

    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status,
            }
          : order,
      ),
    );
  }

  useEffect(() => {
    async function loadOrders() {
      const res = await fetch("/api/orders/list");

      const data = await res.json();

      setOrders(data.orders);
    }

    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        (order.customer_name || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (order.phone || "").toLowerCase().includes(search.toLowerCase()) ||
        (order.package_name || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (order.utr || "").toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ? true : order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="bg-[#16161D] rounded-2xl p-6 mt-8 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6">Orders</h2>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search customer, phone, package or UTR"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg bg-[#0B0B0F] border border-white/10"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-lg bg-[#0B0B0F] border border-white/10"
        >
          <option>All</option>
          <option>Pending Payment</option>
          <option>Payment Submitted</option>
          <option>Payment Verified</option>
          <option>In Production</option>
          <option>Delivered</option>
        </select>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/10">
            <th className="py-3">Customer</th>
            <th>Package</th>
            <th>Amount</th>
            <th>UTR</th>
            <th>Status</th>
            <th>WhatsApp</th>
            <th>Details</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order.id} className="border-b border-white/5">
              <td className="py-4">{order.customer_name}</td>

              <td>{order.package_name}</td>

              <td>₹{order.amount}</td>

              <td>{order.utr || "-"}</td>

              <td>{order.status}</td>

              <td>
                <a
                  href={`https://wa.me/91${(order.phone || "").replace(
                    /\D/g,
                    "",
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-lg bg-green-600 inline-block"
                >
                  WhatsApp
                </a>
              </td>
              <td>
                <button
                  className="px-3 py-2 rounded-lg bg-[#DFBD83] text-black"
                  onClick={() => setSelectedOrder(order)}
                >
                  View
                </button>
              </td>

              <td>
                {order.status === "Payment Submitted" ? (
                  <button
                    className="px-3 py-2 rounded-lg bg-green-600"
                    onClick={() => updateStatus(order.id, "Payment Verified")}
                  >
                    Verify Payment
                  </button>
                ) : order.status === "Payment Verified" ? (
                  <button
                    className="px-3 py-2 rounded-lg bg-blue-600"
                    onClick={() => updateStatus(order.id, "In Production")}
                  >
                    Start Production
                  </button>
                ) : order.status === "In Production" ? (
                  <button
                    className="px-3 py-2 rounded-lg bg-purple-600"
                    onClick={() => updateStatus(order.id, "Delivered")}
                  >
                    Mark Delivered
                  </button>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#16161D] p-6 rounded-2xl max-w-2xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Order Details</h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-red-400"
              >
                Close
              </button>
            </div>

            <div className="space-y-3">
              <p>
                <strong>Name:</strong> {selectedOrder.customer_name}
              </p>

              <p>
                <strong>Phone:</strong> {selectedOrder.phone}
              </p>

              <p>
                <strong>Package:</strong> {selectedOrder.package_name}
              </p>

              <p>
                <strong>Amount:</strong> ₹{selectedOrder.amount}
              </p>

              <p>
                <strong>Occasion:</strong> {selectedOrder.occasion}
              </p>

              <p>
                <strong>Language:</strong> {selectedOrder.language}
              </p>

              <p>
                <strong>UTR:</strong> {selectedOrder.utr || "-"}
              </p>

              <p>
                <strong>Status:</strong> {selectedOrder.status}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {new Date(selectedOrder.created_at).toLocaleString()}
              </p>
              <p>
                <strong>Story:</strong>
              </p>

              <div className="bg-[#0B0B0F] p-4 rounded-xl">
                {selectedOrder.story}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
