import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaMicrochip,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import "./App.css";
import AppRouter from "./AppRouter";

const NOTICE_STORAGE_KEY = "maintenance_completed_notice_shown_v1";

function App() {
  const [showNotice, setShowNotice] = useState(() => {
    try {
      return sessionStorage.getItem(NOTICE_STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const handleContinue = () => {
    try {
      sessionStorage.setItem(NOTICE_STORAGE_KEY, "true");
    } catch {
      // Ignorar si el almacenamiento del navegador está restringido
    }
    setShowNotice(false);
  };

  if (showNotice) {
    return (
      <div className="fixed inset-0 z-[9999] bg-[#0a0d0c]/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto select-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luck-gold/5 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-2xl w-full bg-[#111615] border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-luck-gold to-transparent opacity-60" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl border border-luck-gold/25 bg-zinc-900 flex items-center justify-center text-luck-gold">
              <FaServer size={30} />
            </div>

            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-emerald-400 text-xs font-black uppercase tracking-wider">
                Maintenance Completed
              </span>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-luck-gold text-xs font-bold uppercase tracking-widest">
              Official Network Notice • Vercel Edge Network
            </p>
            <h1 className="text-2xl md:text-4xl font-black italic tracking-tight uppercase text-white">
              Service Restored & 2027 Architecture Ready
            </h1>
          </div>

          <div className="space-y-4 text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
            <p>
              Scheduled infrastructure maintenance on{" "}
              <strong className="text-white font-semibold">Vercel</strong> has
              been{" "}
              <strong className="text-luck-gold font-semibold">
                successfully completed
              </strong>
              . We sincerely apologize for any inconvenience or temporary
              disruption caused during the window.
            </p>
            <p>
              Our deployment nodes are now aligned with the{" "}
              <strong className="text-white font-semibold">
                new hosting plans taking effect this December
              </strong>{" "}
              and the core architectural upgrades prepared for{" "}
              <strong className="text-white font-semibold">2027</strong>.
            </p>
            <p className="text-zinc-300 font-medium">
              All providers have been notified that the service is back online
              and normal operations have resumed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-zinc-900/80 border border-white/5 rounded-2xl p-4 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-luck-gold/10 text-luck-gold shrink-0">
                <FaMicrochip size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Update Scope
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  2027 Architecture & Dec. Plans
                </p>
              </div>
            </div>

            <div className="bg-zinc-900/80 border border-white/5 rounded-2xl p-4 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <FaShieldAlt size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Operational Status
                </p>
                <p className="text-sm font-bold text-white mt-0.5">
                  Online & Fully Operational
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
              <FaExclamationTriangle
                size={15}
                className="text-luck-gold shrink-0"
              />
              <span>
                All recorded data and balances remain intact. Shown once per
                session.
              </span>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-luck-gold/50 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <FaCheckCircle size={14} className="text-luck-gold" />
              Continue to Platform
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return <AppRouter />;
}

export default App;
