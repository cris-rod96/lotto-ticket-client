import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  LuGlobe,
  LuRefreshCw,
  LuServer,
  LuShieldCheck,
  LuSparkles,
} from 'react-icons/lu'
import './App.css'
import AppRouter from './AppRouter'

const MAINTENANCE_MODE = true

const COPY = {
  es: {
    badge: 'Actualización de Infraestructura',
    titleMain: 'PLATAFORMA EN',
    titleAccent: 'RECONVERSIÓN',
    message:
      'Estamos atravesando un proceso de reconversión tecnológica para adoptar nuestros nuevos planes y tarifas. Actualmente, múltiples proyectos están siendo migrados y sus zonas de localización se están ajustando a nuevos servidores de alto rendimiento para brindarte un mejor servicio.',
    items: [
      {
        icon: LuSparkles,
        title: 'Nuevos Planes y Tarifas',
        desc: 'Optimización comercial y nuevas capacidades.',
      },
      {
        icon: LuServer,
        title: 'Migración de Proyectos',
        desc: 'Transferencia segura hacia nuevos nodos.',
      },
      {
        icon: LuGlobe,
        title: 'Ajuste de Localización',
        desc: 'Menor latencia y mayor estabilidad regional.',
      },
    ],
    status: 'La plataforma volverá a estar activa en unos momentos.',
    cta: 'REINTENTAR CONEXIÓN',
    footer: 'Terminal de Venta Autorizada',
  },
  en: {
    badge: 'Infrastructure Upgrade',
    titleMain: 'PLATFORM UNDER',
    titleAccent: 'RECONVERSION',
    message:
      'We are undergoing a technological reconversion process to adopt our new plans and rates. Currently, multiple projects are being migrated and their localization zones are being adjusted to new high-performance servers to provide you with a better service.',
    items: [
      {
        icon: LuSparkles,
        title: 'New Plans & Rates',
        desc: 'Commercial optimization and new capabilities.',
      },
      {
        icon: LuServer,
        title: 'Project Migration',
        desc: 'Secure transfer to new server nodes.',
      },
      {
        icon: LuGlobe,
        title: 'Localization Adjustment',
        desc: 'Lower latency and improved regional stability.',
      },
    ],
    status: 'The platform will be back online shortly.',
    cta: 'RETRY CONNECTION',
    footer: 'Authorized Sales Terminal',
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
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-luck-gold/10 border border-luck-gold/30 text-luck-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-luck-gold animate-pulse" />
                {t.badge}
              </div>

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