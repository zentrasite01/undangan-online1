import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Cover from "./layouts/cover";
import Home from "./layouts/home";

function App() {
  const [showHome, setShowHome] = useState(false);

  return (
    <main className="w-full min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {!showHome ? (
          <motion.section
            key="cover"
            className="min-h-screen flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.8 }}
          >
            <Cover onOpen={() => setShowHome(true)} />
          </motion.section>
        ) : (
          <motion.section
            key="home"
            className="min-h-screen flex items-center justify-center bg-[#f5f5f5]"
          >
            <Home />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
