import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Cover({ onOpen }) {
    const [namaTamu, setNamaTamu] = useState("");
    
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const to = params.get("to"); // ambil ?to=...
        if (to) {
            setNamaTamu(decodeURIComponent(to));
        }
     }, []);
    return (
        <div
            className="min-h-screen w-full flex flex-col items-center justify-center bg-center bg-no-repeat bg-cover text-center px-4"
            style={{ backgroundImage: "url('/asset/wedding.jpeg')" }}
        >
            <motion.div
                className="bg-gray-100/40 px-6 py-16 rounded-lg shadow-lg bg-opacity-60"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.0 }}
            >
                {/* Judul */}
                <p className="text-[#613916] text-lg uppercase tracking-wide font-poppins mb-2">
                    Wedding Invitation
                </p>
                <h1 className="text-4xl md:text-3xl font-vibes font-bold text-black/60 mb-2">
                    Rangga & Anggi
                </h1>

                {/* Ucapan kepada tamu */}
                <p className="text-gray-600 text-sm mb-6">
                    Kepada Yth:<br />
                    Bapak/Ibu/Saudara/i
                </p>
                <h2 className="text-lg font-semibold text-[#2C1B0C] mb-10">
                    {namaTamu || "Tamu Undangan"}
                </h2>

                {/* Tombol buka undangan */}
                <button onClick={onOpen} className="bg-[#2C1B0C] hover:bg-[#6f543c] text-white px-6 py-3 rounded-full shadow-lg transition">
                    Buka Undangan
                </button>
            </motion.div>
        </div>
    );
}
