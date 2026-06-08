"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function PaymentContent() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const selectedPackage = searchParams.get("package");

  const selectedPrice = searchParams.get("price");

  const orderId = searchParams.get("orderId");

  const [utr, setUtr] = useState("");

  async function submitPayment() {
    if (utr.length !== 10) {
      alert("UTR number must be exactly 10 digits");
      return;
    }

    const response = await fetch("/api/orders/update-payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        utr,
      }),
    });

    if (!response.ok) {
      alert("Failed to submit payment");
      return;
    }

    router.push("/payment-success");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-6">
        Complete Your Payment
      </h1>

      <img
        src="/images/upi-qr.png"
        alt="UPI QR"
        className="w-72"
      />

      <p className="mt-4">
        UPI ID: 9341636400@kotak
      </p>

      <p className="text-xl mt-4">
        {selectedPackage}
      </p>

      <p className="text-2xl font-bold mt-2">
        {selectedPrice}
      </p>

      <div className="mt-6 w-full max-w-sm">
        <input
          type="text"
          value={utr}
          onChange={(e) =>
            setUtr(
              e.target.value
                .replace(/\D/g, "")
                .slice(0, 10)
            )
          }
          placeholder="Enter 10-digit UTR Number"
          maxLength={10}
          className="
            w-full
            border
            rounded-xl
            p-3
          "
        />
      </div>

      <button
        className="button mt-4"
        onClick={submitPayment}
      >
        I Have Paid
      </button>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentContent />
    </Suspense>
  );
}