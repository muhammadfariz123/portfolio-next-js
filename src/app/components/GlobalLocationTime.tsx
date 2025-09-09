"use client";

import { useEffect, useState } from "react";

export default function GlobalLocationTime() {
  const [time, setTime] = useState("");
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    // update jam setiap detik
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString("id-ID", { hour12: false }));
    }, 1000);

    // ambil lokasi user
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();

            const city =
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.county ||
              null;

            setLocation(city);
          } catch (error) {
            console.error("Gagal ambil lokasi:", error);
            setLocation(null);
          }
        },
        (err) => {
          console.log("Lokasi ditolak / tidak tersedia:", err);
          setLocation(null);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Lokasi kiri atas */}
      {location && (
        <div className="fixed top-6 left-4 sm:left-6 text-xs sm:text-sm text-gray-600 dark:text-gray-300 z-50">
          {location}
        </div>
      )}

      {/* Jam kanan atas */}
      <div className="fixed top-6 right-4 sm:right-6 text-xs sm:text-sm text-gray-600 dark:text-gray-300 z-50">
        {time}
      </div>
    </>
  );
}
