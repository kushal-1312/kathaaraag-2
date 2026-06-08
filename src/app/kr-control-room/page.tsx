"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function StudioLoginPage() {
const router = useRouter();

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

async function handleLogin() {
setLoading(true);
setError("");

try {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username,
      password
    })
  });

  if (!response.ok) {
    setError("Invalid credentials");
    setLoading(false);
    return;
  }

  router.push("/kr-control-room/dashboard");
} catch {
  setError("Login failed");
}

setLoading(false);

}

return ( <div
   className="
     min-h-screen
     flex
     items-center
     justify-center
     bg-[#0B0B0F]
     px-6
   "
 > <div
     className="
       w-full
       max-w-md
       bg-[#16161D]
       border
       border-white/10
       rounded-3xl
       p-8
     "
   > <p className="text-[#DFBD83] text-sm uppercase tracking-widest">
KathaaRaag </p>

    <h1 className="text-3xl font-bold text-white mt-2">
      Studio Control Room
    </h1>

    <p className="text-gray-400 mt-2">
      Authorized access only.
    </p>

    <div className="mt-8 space-y-4">
      <input
        className="w-full p-3 rounded-xl bg-black/30"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        className="w-full p-3 rounded-xl bg-black/30"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      <button
        onClick={handleLogin}
        disabled={loading}
        className="
          w-full
          p-3
          rounded-xl
          bg-[#DFBD83]
          text-black
          font-semibold
        "
      >
        {loading
          ? "Signing In..."
          : "Access Studio"}
      </button>
    </div>
  </div>
</div>


);
}
