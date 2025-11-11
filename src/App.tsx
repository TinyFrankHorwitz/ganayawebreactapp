import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Wrench } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-900 to-fuchsia-800 flex flex-col items-center justify-center text-white text-center p-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md"
      >
        <motion.div
          initial={{ rotate: -20, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-2xl">
            <Wrench size={50} className="text-fuchsia-300 animate-pulse" />
          </div>
        </motion.div>

        <h1 className="text-4xl font-extrabold mb-3 tracking-tight">
          Ganaya is getting an upgrade 🚀
        </h1>

        <p className="text-gray-200 mb-6 leading-relaxed">
          We're working hard to bring you something amazing. The app is currently under maintenance, but we’ll be back soon — better than ever.
        </p>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Button
            className="bg-fuchsia-500 hover:bg-fuchsia-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all"
            onClick={() => setShowForm((prev) => !prev)}
          >
            {showForm ? "Hide form" : "Notify me when it’s live"}
          </Button>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <ContactForm />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <footer className="absolute bottom-6 text-sm text-gray-400">
        © {new Date().getFullYear()} Ganaya — All rights reserved.
      </footer>
    </div>
  );
}
