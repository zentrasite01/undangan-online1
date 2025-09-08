import { useEffect, useState } from "react";

export default function Countdown({ targetDate }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Menit: Math.floor((difference / 1000 / 60) % 60),
        Detik: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { Expired: "Acara Dimulai 🎉" };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="text-center my-10">
      <h2 className="text-3xl font-bold text-[#2C1B0C] mb-6">
        Hitung Mundur Acara
      </h2>
      <div className="flex justify-center gap-4">
        {Object.entries(timeLeft).map(([label, value]) => (
          <div
            key={label}
            className="bg-white/70 backdrop-blur-md rounded-lg px-5 py-3 shadow-lg"
          >
            <p className="text-3xl font-bold text-[#2C1B0C]">{value}</p>
            <p className="uppercase text-sm text-[#5c4033]">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
