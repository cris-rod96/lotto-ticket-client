import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  LuClock,
  LuGlobe,
  LuListOrdered,
  LuRefreshCw,
  LuServer,
  LuShieldCheck,
  LuSparkles,
} from 'react-icons/lu'
import './App.css'
import AppRouter from './AppRouter'

const MAINTENANCE_MODE = false
const ESTIMATED_TIME_EC = '23:50'

const COPY = {
  es: {
    badge: 'Cola de Reconversión Activa',
    queuePill: 'Turno #123 · Ventana ECT',
    titleMain: 'SERVICIO EN',
    titleAccent: 'COLA',
    message:
      'Tu sesión está en fila mientras completamos la reconversión tecnológica para adoptar nuestros nuevos planes y tarifas. Varios proyectos ya están cruzando el carril de migración y ajustando su zona de localización hacia nuevos servidores de alto rendimiento.',
    etaLabel: 'Reapertura estimada',
    etaValue: `${ESTIMATED_TIME_EC} · Hora de Ecuador (UTC-5)`,
    items: [
      {
        icon: LuSparkles,
        title: 'Nuevos Planes y Tarifas',
        desc: 'Sincronizando esquemas comerciales sin perder tu historial.',
      },
      {
        icon: LuServer,
        title: 'Carril de Migración',
        desc: 'Proyectos moviéndose por lotes a nodos de nueva generación.',
      },
      {
        icon: LuGlobe,
        title: 'Zona Ecuador (ECT)',
        desc: 'Enrutamiento optimizado para menor latencia y mayor estabilidad.',
      },
    ],
    status: `Operativo desde las ${ESTIMATED_TIME_EC} hora de Ecuador. Mantén esta pestaña o reintenta en un momento.`,
    cta: 'REVISAR MI TURNO',
    footer: 'Terminal de Venta Autorizada · Control de Cola',
  },
  en: {
    badge: 'Reconversion Queue Active',
    queuePill: 'Slot #04 · ECT Window',
    titleMain: 'SERVICE IN',
    titleAccent: 'QUEUE',
    message:
      'Your session is lined up while we finish our technological reconversion to roll out new plans and rates. Active projects are moving through the migration lane and tuning their localization zones onto high-performance servers.',
    etaLabel: 'Estimated go-live',
    etaValue: `${ESTIMATED_TIME_EC} · Ecuador Time (UTC-5)`,
    items: [
      {
        icon: LuSparkles,
        title: 'New Plans & Rates',
        desc: 'Syncing pricing tiers while keeping your records intact.',
      },
      {
        icon: LuServer,
        title: 'Migration Lane',
        desc: 'Projects shifting in batches to next-gen server nodes.',
      },
      {
        icon: LuGlobe,
        title: 'Ecuador Zone (ECT)',
        desc: 'Routing tuned for lower latency and rock-solid uptime.',
      },
    ],
    status: `Back in service from ${ESTIMATED_TIME_EC} Ecuador time. Hold tight or check your spot shortly.`,
    cta: 'CHECK MY SPOT',
    footer: 'Authorized Sales Terminal · Queue Control',
  },
}

function MaintenanceScreen() {
  const [lang, setLang] = useState('es')
  const t = COPY[lang]

  const handleRetry = () => {
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-luck-green-dark flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* --- FONDO ANIMADO --- */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <motion.div
          animate={{
            x: [0, 50, -20, 0],
            y: [0, -30, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 -left-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-luck-green-bright/20 rounded-full blur-[100px]"
        />

        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 50, -20, 0],
            scale: [1, 1.1, 1, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear', delay: 1 }}
          className="absolute bottom-1/4 -right-20 w-[250px] h-[250px] sm:w-[450px] sm:h-[450px] bg-luck-gold/10 rounded-full blur-[100px]"
        />

        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{
              opacity: [0, 0.3, 0],
              y: -500,
              x: Math.sin(i) * 100,
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
              delay: i * 2,
              ease: 'easeInOut',
            }}
            className="absolute bottom-0 w-1 h-1 bg-luck-gold rounded-full blur-[1px]"
            style={{ left: `${15 * i + 10}%` }}
          />
        ))}
      </div>

      {/* --- TARJETA DE NOTIFICACIÓN --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg sm:max-w-2xl"
      >
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-luck-gold/20 to-luck-green-bright/20 rounded-[2.5rem] blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

          <div className="relative bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-2xl p-6 sm:p-10">
            {/* Selector de idioma ES / EN */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-luck-gold/10 border border-luck-gold/30 text-luck-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-luck-gold animate-pulse" />
                {t.badge}
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-white/70 text-[11px] font-mono">
                  <LuListOrdered className="text-luck-gold" size={13} />
                  {t.queuePill}
                </span>

                <div className="inline-flex bg-white/5 border border-white/10 rounded-xl p-1">
                  {['es', 'en'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                        lang === code
                          ? 'bg-gradient-to-r from-luck-gold to-luck-gold-dark text-luck-green-dark shadow-sm'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Logo y Título */}
            <div className="flex flex-col items-center text-center mb-6">
              <motion.img
                whileHover={{ rotate: [0, -5, 5, 0] }}
                src="/logo_principal.png"
                alt="El Golpe de la Suerte"
                className="w-24 sm:w-32 mb-5 drop-shadow-[0_0_25px_rgba(251,191,36,0.45)]"
              />
              <h1 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tighter leading-tight">
                {t.titleMain}{' '}
                <span className="bg-gradient-to-r from-luck-gold to-yellow-200 bg-clip-text text-transparent">
                  {t.titleAccent}
                </span>
              </h1>
              <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
                {t.message}
              </p>

              {/* Bloque destacado con la hora de Ecuador */}
              <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-luck-gold/10 border border-luck-gold/30 text-luck-gold">
                <LuClock size={17} className="shrink-0" />
                <span className="text-[11px] uppercase tracking-widest font-bold text-white/70">
                  {t.etaLabel}:
                </span>
                <span className="font-mono font-black text-sm sm:text-base text-yellow-200">
                  {t.etaValue}
                </span>
              </div>
            </div>

            {/* Puntos clave de la migración */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              {t.items.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center sm:text-left"
                  >
                    <Icon className="text-luck-gold mx-auto sm:mx-0 mb-2" size={20} />
                    <h2 className="text-white font-bold text-xs uppercase tracking-wider mb-1">
                      {item.title}
                    </h2>
                    <p className="text-white/55 text-xs leading-snug">{item.desc}</p>
                  </div>
                )
              })}
            </div>

            {/* Estado y Botón de Reintentar */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-luck-gold text-xs sm:text-sm font-semibold text-center">
                <div className="w-4 h-4 border-2 border-luck-gold/30 border-t-luck-gold rounded-full animate-spin shrink-0" />
                <span>{t.status}</span>
              </div>

              <motion.button
                type="button"
                onClick={handleRetry}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-10 py-3.5 font-display font-black rounded-2xl flex items-center justify-center gap-2.5 bg-gradient-to-r from-luck-gold via-yellow-500 to-luck-gold-dark text-luck-green-dark shadow-[0_0_20px_rgba(251,191,36,0.35)] text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
              >
                <LuRefreshCw size={16} />
                {t.cta}
              </motion.button>
            </div>

            <div className="mt-7 flex justify-center items-center gap-2 text-[10px] text-white/30 font-bold uppercase tracking-widest">
              <LuShieldCheck className="text-luck-green-bright" />
              {t.footer}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function App() {
  if (MAINTENANCE_MODE) {
    return <MaintenanceScreen />
  }

  return <AppRouter />
}

export default App
