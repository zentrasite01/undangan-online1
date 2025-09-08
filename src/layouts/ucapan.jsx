import { useState, useEffect } from "react";

export default function FormUcapan() {
    const [nama, setNama] = useState("");
    const [pesan, setPesan] = useState("");
    const [konfirmasi, setKonfirmasi] = useState("hadir");
    const [status, setStatus] = useState("");
    const [ucapanList, setUcapanList] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/ucapan")
        .then((res) => res.json())
        .then((data) => setUcapanList(data))
        .catch((err) => console.error("Error fetch ucapan:", err));
    }, []);
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:5000/api/ucapan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nama, pesan, konfirmasi }),
        });
        const data = await res.json();

        if (res.ok) {
            setStatus("✅ Ucapan berhasil disimpan!");
            setUcapanList([data, ...ucapanList]); // langsung tampilkan di list
            setNama("");
            setPesan("");
            setKonfirmasi("hadir");
        } else {
            setStatus("❌ Gagal menyimpan: " + data.error);
        }
        } catch (err) {
            setStatus("⚠️ Error: " + err.message);
        }
    };

    return (
        <div className="bg-white/20 backdrop-blur-md py-12 px-6 mt-10 rounded-2xl shadow-lg max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-[#2C1B0C] mb-6">
                Buku Tamu
            </h2>

            {status && <p className="mb-4">{status}</p>}

            {/* 🔹 Form input */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left px-6">
                <div>
                    <label className="block text-sm font-medium">Nama</label>
                    <input
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        className="w-full border p-2 rounded"
                        placeholder="Masukkan nama kamu"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">Pesan / Ucapan</label>
                    <textarea
                        value={pesan}
                        onChange={(e) => setPesan(e.target.value)}
                        className="w-full border p-2 rounded"
                        placeholder="Tulis ucapan..."
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">
                        Konfirmasi Kehadiran
                    </label>
                    <select
                        value={konfirmasi}
                        onChange={(e) => setKonfirmasi(e.target.value)}
                        className="w-full border p-2 rounded"
                    >
                    <option value="hadir">Hadir</option>
                    <option value="tidak">Tidak Hadir</option>
                    </select>
                </div>
                <button type="submit" className="w-full bg-[#2C1B0C] text-white py-2 rounded hover:bg-[#6f543c]">
                     Kirim Ucapan
                </button>
            </form>

            {/* 🔹 List ucapan */}
            <div className="mt-10 text-left px-4">
                <h3 className="text-xl font-semibold text-[#2C1B0C] mb-4">
                    Ucapan Tamu
                </h3>

                {ucapanList.length === 0 ? (
                    <p className="text-gray-600 italic">Belum ada ucapan</p>
                ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                        {ucapanList.map((u) => (
                            <div key={u.id} className="bg-white/70 p-3 rounded-lg shadow-sm">
                                <p className="font-bold text-gray-800">{u.nama}</p>
                                <p className="text-gray-700">{u.pesan}</p>
                                <span
                                    className={`inline-block mt-2 text-sm px-3 py-1 rounded-full ${
                                    u.konfirmasi === "hadir"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}>
                                    {u.konfirmasi === "hadir" ? "✅ Hadir" : "❌ Tidak Hadir"}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
