"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Swal from "sweetalert2";

export default function OTPPage() {
  const [otp, setOtp] = useState("");
  const [phone, setPhone] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const searchParams = useSearchParams();
    setPhone(searchParams.get("phone"));
  }, []);

  const correctOTP = "123456"; // Simulated OTP

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === correctOTP) {
      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: `Your account for ${phone} has been successfully created.`,
      }).then(() => {
        router.push("/"); // redirect to login
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid OTP",
        text: "Please enter the correct OTP sent to your mobile number.",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-4">
      <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">Verify OTP</h2>
        <p className="text-center text-gray-600 mb-6">
          Enter the 6-digit OTP sent to <strong>{phone ?? "your phone"}</strong>
        </p>
        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 focus:outline-none placeholder-gray-400 text-black"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-500 hover:scale-105 transition transform duration-300"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}
