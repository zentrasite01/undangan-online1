import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Countdown from "./countdown"; 
import Ucapan from "./ucapan"; 
import { AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaEnvelope, FaPlay, FaPause } from "react-icons/fa";

export default function Home() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showMusicName, setShowMusicName] = useState(false);
    const [overlayOpacity, setOverlayOpacity] = useState(0);

    const images = import.meta.glob("/src/assets/gallery/*.{jpg,png,jpeg}", {
        eager: true,
    });
    const galleryImages = Object.values(images).map((img) => img.default);
    
    const musicName = "Musik Baliness"; 
    useEffect(() => {
        const audio = audioRef.current;
            if (audio) {
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise
                    .then(() => {
                        setIsPlaying(true);
                        setShowMusicName(true);
                        setTimeout(() => setShowMusicName(false), 3000); 
                    })
                    .catch(() => setIsPlaying(false));
                }
            }
        const handleScroll = () => {
        const opacity = Math.min(window.scrollY / 500, 0.4);
            setOverlayOpacity(opacity);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMusic = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play();
            setIsPlaying(true);
            setShowMusicName(true);
            setTimeout(() => setShowMusicName(false), 3000);
        }
    };

    return (
        <main className="relative min-h-screen">
            {/* Background tetap diam */}
            <div className="fixed inset-0 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('/asset/wedding.jpeg')" }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black transition duration-300"  style={{ opacity: overlayOpacity }}/></div>
                <audio ref={audioRef} src="/asset/musik_baliness.mp3" loop autoPlay controls={false}/>
                <button onClick={toggleMusic} className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-white/70 hover:bg-white shadow-lg flex items-center justify-center transition">
                    {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
                </button>
                <AnimatePresence>
                    {showMusicName && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="fixed bottom-20 right-6 bg-white/80 text-black px-4 py-2 rounded shadow-lg z-50"
                        >
                            {musicName}
                        </motion.div>
                    )}
                </AnimatePresence>
                <motion.div
                    className="relative flex flex-col items-center justify-end min-h-screen text-white text-center pb-10"
                    initial={{ opacity: 0, y: 300 }}   // mulai lebih jauh di bawah
                    animate={{ opacity: 1, y: 0 }}     // naik ke posisi bawah
                    exit={{ opacity: 0, y: -100 }}     // keluar ke atas
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    <p className="text-xl mb-2">Undangan Pernikahan</p>
                    <p className="text-lg mb-4">Kamis, 23 November 2021</p>
                    <p className="text-3xl font-bold">Rangga Wijaya</p>
                    <p className="text-2xl">&</p>
                    <p className="text-3xl font-bold">Anggi Pande</p>
                </motion.div>
                <div className="relative min-h-screen bg-[#e5ded0] flex flex-col items-center justify-start text-center px-4 md:px-0 rounded-t-lg">
                    {/* Ornamen atas */}
                    <motion.div
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mt-6 w-full"
                    >
                        <motion.img
                            src="/asset/ornamen1.png"
                            alt="ornament"
                            className="w-full max-w-2xl mx-auto object-contain"
                            animate={{ y: [0, -5, 0] }} 
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        /></motion.div>
                        {/* Isi konten */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="mt-4 mb-6 px-4"
                        >
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                                Salam
                            </h2>
                            <p className="text-sm md:text-base text-white/80 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec dapibus
                                dui in feugiat venenatis. Interdum et malesuada fames ac ante ipsum
                                primis in faucibus.
                            </p>
                        </motion.div>

                        {/* Card pengantin pria */}
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="bg-white/40 px-4 py-4 flex items-center gap-4 w-[90%] md:w-[70%] rounded-2xl shadow-md overflow-hidden"
                        >
                        {/* Gambar kiri */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className="w-1/3"
                        >
                            <img
                                src="/asset/cowok.jpeg"
                                alt="cowok-wedding"
                                className="rounded-lg w-full object-cover"
                            />
                        </motion.div>
                        {/* Teks kanan */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="w-2/3 text-left"
                        >
                            <p className="text-base md:text-lg font-semibold text-gray-800">
                                Rangga Wijaya
                            </p>
                            <p className="text-xs md:text-sm text-gray-600">
                                Putra dari Bapak A & Ibu B
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Simbol & */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                        className="text-center mt-4 mb-2"
                    >
                        <motion.p
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-2xl font-bold text-white"
                        >
                            &
                        </motion.p>
                    </motion.div>

                    {/* Card pengantin wanita */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/40 px-4 py-4 flex items-center gap-4 w-[90%] md:w-[70%] rounded-2xl shadow-md mt-4 overflow-hidden"
                    >
                        {/* Gambar kiri */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className="w-1/3"
                        >
                            <img
                                src="/asset/cewek.jpeg"
                                alt="cewek-wedding"
                                className="rounded-lg w-full object-cover"
                            />
                        </motion.div>
                        {/* Teks kanan */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="w-2/3 text-left"
                        >
                            <p className="text-base md:text-lg font-semibold text-gray-800">
                                Sinta Dewi
                            </p>
                            <p className="text-xs md:text-sm text-gray-600">
                                Putri dari Bapak X & Ibu Y
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Ornamen bawah */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="mt-6 w-full"
                    >
                        <motion.img
                            src="/asset/ornamen2.png"
                            alt="ornament"
                            className="w-full max-w-2xl mx-auto object-contain"
                            animate={{ y: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        />
                    </motion.div>
                </div>
                {/* Gallery */}
                <div className="relative px-6 py-10 bg-white/30 mt-20">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                        Gallery
                    </h2>

                    {/* Ornamen */}
                    <div className="flex justify-center mb-8">
                        <img
                            src="/asset/ornamen5.png"
                            alt="ornamen-gallery"
                            className="w-64 object-contain"
                        />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {galleryImages.map((src, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                className="overflow-hidden rounded-lg shadow-md"
                            >
                                <img
                                    src={src}
                                    alt={`gallery-${idx + 1}`}
                                    className="w-full h-48 object-cover hover:scale-110 transition duration-500"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
                {/* RPSV*/}
                <div className="relative px-6 py-10 bg-white/50 rounded-lg mt-30">
                    {/* Judul */}
                    <motion.h3
                        initial={{ opacity: 0, y: -40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl font-semibold text-center mb-6 text-black/80 mt-4"
                    >
                        Resepsi
                    </motion.h3>
                
                    {/* Ornamen atas */}
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-6 w-full"
                    >
                        <img
                            src="/asset/ornamen4.png"
                            alt="ornament"
                            className="w-full max-w-2xl mx-auto object-contain"
                        />
                    </motion.div>
                
                    {/* Grid teks kiri kanan */}
                    <div className="grid grid-cols-2 mt-2">
                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-left"
                        >
                            Teks di Kiri
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-right"
                        >
                            Teks di Kanan
                        </motion.p>
                    </div>
                
                    {/* Ornamen bawah */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="mt-6 w-full"
                    >
                        <img
                            src="/asset/ornamen3.png"
                            alt="ornament"
                            className="w-full max-w-2xl mx-auto object-contain"
                        />
                    </motion.div>
                
                    {/* Lokasi & Map */}
                    <div className="text-center mt-10">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="text-2xl font-bold text-[#2C1B0C] mb-4 flex items-center justify-center gap-2"
                        >
                            <MapPin className="w-6 h-6 text-red-600" />
                            Lokasi Acara
                        </motion.h2>
                
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1.2 }}
                            className="aspect-[16/10] w-full max-w-3xl mx-auto rounded-lg shadow-lg overflow-hidden"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.547293726459!2d115.17073857477573!3d-8.639383391407176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd238bbb9f7e685%3A0x4bee0abe21c5ebd5!2sJl.%20Raya%20Kerobokan%2C%20Kerobokan%20Kaja%2C%20Kec.%20Kuta%20Utara%2C%20Kabupaten%20Badung%2C%20Bali%2080361!5e0!3m2!1sid!2sid!4v1757139244112!5m2!1sid!2sid"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                            ></iframe>
                        </motion.div>
                
                        {/* Tombol Google Maps */}
                        <motion.a
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1.4 }}
                            href="https://maps.google.com/?q=-8.639383391407176,115.17073857477573"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 bg-[#2C1B0C] hover:bg-[#6f543c] text-white px-5 py-2 rounded-lg shadow-md transition"
                        >
                            <MapPin className="w-5 h-5" />
                            Buka di Google Maps
                        </motion.a>
                
                        {/* Countdown */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 1.6 }}
                            className="mt-6"
                        >
                            <Countdown targetDate="2025-12-31T17:00:00" />
                        </motion.div>
                    </div>
                </div>
                <div className="bg-white/10 ">
                    <div>
                        <Ucapan/>
                    </div>
                </div>
                <div id="terima-kasih" className="relative flex items-center justify-center min-h-screen bg-center">
                    <motion.div
                        className="p-10 text-center max-w-md"
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <motion.h2
                            className="text-3xl font-bold text-white mb-4"
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            Terima Kasih!
                        </motion.h2>
                        <motion.p
                            className="text-white leading-relaxed mb-6"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            Terima kasih atas doa dan ucapan yang telah diberikan.  
                            Semoga segala kebaikan kembali untukmu 🤍
                        </motion.p>
                        <motion.p
                            className="text-sm text-white/60 italic"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.9, duration: 0.8 }}
                        >
                            Dengan penuh rasa syukur, kami menghaturkan terima kasih.
                        </motion.p>
                    </motion.div>
                </div>
                <div className="relative bg-green-900 px-2 py-2 rounded-t-lg">
                    <div className="px-18 py-4 flex items-center justify-between gap-6 ml-4 rounded-l-lg">
                        {/* Gambar kiri */}
                        <div className="w-1/3 ">
                            <img src="asset/zentra.png" alt="ZentraSite" className="rounded-md w-full object-cover"/>
                        </div>
                        {/* Teks kanan */}
                        <div className="w-2/3 text-left">
                            <p className="text-lg font-semibold text-white">Zentrasite.com</p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4 mb-4">
                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-md bg-gray-400 transition"
                        >
                            <FaWhatsapp size={22} />
                        </a>
                        <a
                            href="https://instagram.com/zentrasite"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-md bg-gray-400 transition"
                        >
                            <FaInstagram size={22} />
                        </a>
                        <a
                            href="mailto:info@zentrasite.com"
                            className="p-3 rounded-md bg-gray-400 transition"
                        >
                            <FaEnvelope size={22} />
                        </a>
                    </div>
                    <div className="flex justify-center gap-4 mb-10 text-white">
                        <p>powered by zentrasite @ 2025</p>
                    </div>
                </div>
            <div>        
        </div>
    </main>
  );
}
