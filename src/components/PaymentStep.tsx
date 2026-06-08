"use client";

import { useState } from "react";

export default function PaymentStep() {
  const [utr, setUtr] = useState("");

  const amount = 1999;

  return (
    <div className="max-w-xl mx-auto">

      <h2 className="text-3xl font-bold mb-6">
        Complete Payment
      </h2>

      <div className="glass p-6 rounded-3xl">

        <img
          src="/images/upi-qr.png"
          alt="UPI QR"
          className="w-72 mx-auto"
        />

        <p className="mt-4 text-center">
          UPI ID: xxxxx@upi
        </p>

        <p className="text-center text-2xl font-bold mt-2">
          ₹{amount}
        </p>

        <a
          href={`upi://pay?pa=xxxxx@upi&pn=KathaaRaag&am=${amount}&cu=INR`}
          className="block text-center mt-4 bg-purple-600 p-3 rounded-xl"
        >
          Pay Using UPI App
        </a>

        <input
          type="text"
          placeholder="Enter UTR Number"
          value={utr}
          onChange={(e) => setUtr(e.target.value)}
          className="w-full mt-6 p-3 rounded-xl bg-slate-800"
        />

      </div>
    </div>
  );
}