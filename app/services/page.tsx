"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/services/");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const bookService = async (id: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      router.push("/login");
      return;
    }

    try {
      setBookingId(id);

      const res = await fetch("http://127.0.0.1:8000/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          service_id: id,
          address: "Default Address",
          problem_description: "Booked from services page",
        }),
      });

      if (res.ok) {
        alert("✅ Booking Successful");
      } else {
        alert("❌ Booking Failed");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBookingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050505] via-[#0b0f19] to-black text-white px-6 py-20">
      
      {/* HEADER */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          Laptop Repair Services
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Fast, reliable and professional solutions for your laptop
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex justify-center mt-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400"></div>
        </div>
      )}

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((s) => (
          <div
            key={s.id}
            className="group relative bg-[#0f172a]/70 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:-translate-y-2"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition"></div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-xl font-semibold mb-2 text-white">
                {s.title}
              </h2>

              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {s.description || "Professional laptop repair service"}
              </p>

              <div className="flex justify-between items-center mb-5">
                <span className="text-2xl font-bold text-green-400">
                  ₹{s.price}
                </span>
              </div>

              <button
                onClick={() => bookService(s.id)}
                disabled={bookingId === s.id}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  bookingId === s.id
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-green-600 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
                }`}
              >
                {bookingId === s.id ? "Processing..." : "🚀 Book Now"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY */}
      {!loading && services.length === 0 && (
        <p className="text-center text-gray-500 mt-16">
          No services available
        </p>
      )}
    </div>
  );
}