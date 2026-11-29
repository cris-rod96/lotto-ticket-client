// import usePaginationWindow from '@/hooks/usePaginationWindow'
// import { AnimatePresence } from 'framer-motion'
// import {
//   LuChevronLeft,
//   LuChevronRight,
//   LuEye,
//   LuFileText,
//   LuImage,
//   LuInbox,
//   LuRefreshCcw,
//   LuTrendingDown,
//   LuTrendingUp,
//   LuTrophy,
// } from 'react-icons/lu'

// const ResultadoTable = ({
//   currentData,
//   loading,
//   handleOpenDetalle,
//   handlePrepareFlyer,
//   handleGenerarReporteGanadores,
//   handleActualizarResultado,
//   totalPages,
//   currentPage,
//   setCurrentPage,
//   isAdmin,
// }) => {
//   const pageNumbers = usePaginationWindow(currentPage, totalPages)

//   return (
//     <div className="bg-[#111615] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col min-h-[600px]">
//       <div className="overflow-x-auto custom-scrollbar">
//         <table className="w-full text-left border-collapse">
//           <thead>
//             <tr className="bg-white/[0.02] text-zinc-400 uppercase text-[10px] font-black tracking-[0.2em]">
//               <th className="p-6">Sorteo</th>
//               <th className="p-6">Fecha / Hora</th>
//               <th className="p-6">Ventas</th>
//               <th className="p-6">Monto Premio</th>
//               <th className="p-6">Monto Pagado</th>
//               <th className="p-6">Por Pagar</th>
//               <th className="p-6">Utilidad Neta</th>
//               <th className="p-6 text-right">Acciones</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-white/[0.03]">
//             <AnimatePresence mode="wait">
//               {loading ? (
//                 <tr key="loading">
//                   <td
//                     colSpan="8"
//                     className="p-32 text-center text-zinc-500 font-black tracking-[0.2em]"
//                   >
//                     <div className="flex flex-col items-center justify-center min-h-[300px]">
//                       CARGANDO DATOS...
//                     </div>
//                   </td>
//                 </tr>
//               ) : currentData && currentData.length > 0 ? (
//                 currentData.map((res) => {
//                   const sorteo = res?.Sorteo || {}
//                   const cat = sorteo?.Catalogo || {}
//                   const cifra = sorteo?.Cifra || {}
//                   const util = parseFloat(sorteo?.utilidadNeta || 0)

//                   return (
//                     <tr key={res.id} className="hover:bg-white/[0.01]">
//                       <td className="p-6">
//                         <div className="flex items-center gap-4">
//                           <div className="w-10 h-10 rounded-xl bg-luck-gold/10 flex items-center justify-center text-luck-gold border border-luck-gold/20">
//                             <LuTrophy size={20} />
//                           </div>
//                           <div>
//                             <p className="text-white font-bold">{cat.nombre || 'N/A'}</p>
//                             <p className="text-[10px] text-zinc-500">
//                               № {sorteo.numero || '---'} ({cifra.cantidad || 0} cifras)
//                             </p>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="p-6 font-bold">
//                         {sorteo.fechaSorteo || '---'}
//                         <span className="block text-[10px] text-zinc-500">
//                           {sorteo.horaSorteo || '---'}
//                         </span>
//                       </td>
//                       <td className="p-6 font-black">
//                         ${parseFloat(sorteo.montoRecaudado || 0).toFixed(2)}
//                       </td>
//                       <td className="p-6 text-luck-gold font-black">
//                         $
//                         {(
//                           parseFloat(sorteo.montoPagado || 0) +
//                           parseFloat(sorteo.montoPorPagar || 0)
//                         ).toFixed(2)}
//                       </td>
//                       <td className="p-6 font-black text-cyan-400">
//                         ${parseFloat(sorteo.montoPagado || 0).toFixed(2)}
//                       </td>
//                       <td className="p-6 font-black text-orange-400">
//                         ${parseFloat(sorteo.montoPorPagar || 0).toFixed(2)}
//                       </td>
//                       <td className="p-6">
//                         <div
//                           className={`flex items-center gap-2 font-black ${util >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}
//                         >
//                           {util >= 0 ? <LuTrendingUp size={16} /> : <LuTrendingDown size={16} />} $
//                           {util.toFixed(2)}
//                         </div>
//                       </td>
//                       <td className="p-6 flex justify-end gap-2">
//                         <button
//                           onClick={() => handleOpenDetalle(res)}
//                           className="p-3 bg-zinc-900 rounded-xl text-zinc-400 hover:text-luck-gold"
//                         >
//                           <LuEye size={16} />
//                         </button>
//                         <button
//                           onClick={() => handlePrepareFlyer(res)}
//                           className="p-3 bg-zinc-900 rounded-xl text-emerald-400"
//                         >
//                           <LuImage size={16} />
//                         </button>
//                         <button
//                           onClick={() => handleGenerarReporteGanadores(res)}
//                           className="p-3 bg-zinc-900 rounded-xl text-blue-400"
//                         >
//                           <LuFileText size={16} />
//                         </button>
//                         {isAdmin && (
//                           <button
//                             onClick={() => handleActualizarResultado(res)}
//                             className="p-3 bg-zinc-900 rounded-xl text-yellow-500 hover:text-yellow-400 border border-yellow-500/20"
//                             title="Recalcular resultado"
//                           >
//                             <LuRefreshCcw size={16} />
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   )
//                 })
//               ) : (
//                 <tr key="empty">
//                   <td colSpan="8" className="h-[400px]">
//                     <div className="flex flex-col items-center justify-center w-full h-full">
//                       <LuInbox size={80} className="mb-4 text-luck-gold opacity-30" />
//                       <p className="text-sm font-black uppercase tracking-[0.4em] text-white opacity-40">
//                         No hay registros
//                       </p>
//                     </div>
//                   </td>
//                 </tr>
//               )}
//             </AnimatePresence>
//           </tbody>
//         </table>
//       </div>

//       {totalPages > 1 && (
//         <div className="mt-auto p-6 border-t border-white/5 bg-white/[0.01] flex justify-between items-center">
//           <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
//             Página {currentPage} de {totalPages}
//           </p>
//           <div className="flex items-center gap-3">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => p - 1)}
//               className="p-2.5 bg-zinc-900 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-20"
//             >
//               <LuChevronLeft size={20} />
//             </button>
//             <div className="flex gap-1">
//               {pageNumbers.map((page, i) => (
//                 <button
//                   key={i}
//                   onClick={() => typeof page === 'number' && setCurrentPage(page)}
//                   className={`w-8 h-8 rounded-lg text-[10px] font-black ${currentPage === page ? 'bg-luck-gold text-black' : 'text-zinc-500 hover:bg-white/5'}`}
//                 >
//                   {page}
//                 </button>
//               ))}
//             </div>
//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((p) => p + 1)}
//               className="p-2.5 bg-zinc-900 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-20"
//             >
//               <LuChevronRight size={20} />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default ResultadoTable
import usePaginationWindow from '@/hooks/usePaginationWindow'
import { AnimatePresence } from 'framer-motion'
import {
  LuChevronLeft,
  LuChevronRight,
  LuEye,
  LuFileText,
  LuImage,
  LuInbox,
  LuRefreshCcw,
  LuTrendingDown,
  LuTrendingUp,
  LuTrophy,
} from 'react-icons/lu'
 
// Cálculos compartidos entre tabla y tarjetas
const getDatos = (res) => {
  const sorteo = res?.Sorteo || {}
  const pagado = parseFloat(sorteo.montoPagado || 0)
  const porPagar = parseFloat(sorteo.montoPorPagar || 0)
  return {
    sorteo,
    cat: sorteo?.Catalogo || {},
    cifra: sorteo?.Cifra || {},
    ventas: parseFloat(sorteo.montoRecaudado || 0),
    pagado,
    porPagar,
    premio: pagado + porPagar,
    util: parseFloat(sorteo?.utilidadNeta || 0),
  }
}
 
const EstadoCargando = () => (
  <div className="flex flex-col items-center justify-center min-h-[240px] lg:min-h-[300px] text-zinc-500 font-black tracking-[0.2em] text-xs text-center">
    CARGANDO DATOS...
  </div>
)
 
const EstadoVacio = () => (
  <div className="flex flex-col items-center justify-center w-full py-20 lg:h-[400px]">
    <LuInbox size={80} className="mb-4 text-luck-gold opacity-30" />
    <p className="text-sm font-black uppercase tracking-[0.4em] text-white opacity-40 text-center">
      No hay registros
    </p>
  </div>
)
 
const ResultadoTable = ({
  currentData,
  loading,
  handleOpenDetalle,
  handlePrepareFlyer,
  handleGenerarReporteGanadores,
  handleActualizarResultado,
  totalPages,
  currentPage,
  setCurrentPage,
  isAdmin,
}) => {
  const pageNumbers = usePaginationWindow(currentPage, totalPages)
  const hayDatos = currentData && currentData.length > 0
 
  return (
    <div className="bg-[#111615] border border-white/10 rounded-3xl lg:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col lg:min-h-[600px]">
      {/* ===== VISTA TABLA (lg en adelante: son 8 columnas) ===== */}
      <div className="hidden lg:block overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] text-zinc-400 uppercase text-[10px] font-black tracking-[0.2em]">
              <th className="p-6">Sorteo</th>
              <th className="p-6">Fecha / Hora</th>
              <th className="p-6">Ventas</th>
              <th className="p-6">Monto Premio</th>
              <th className="p-6">Monto Pagado</th>
              <th className="p-6">Por Pagar</th>
              <th className="p-6">Utilidad Neta</th>
              <th className="p-6 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            <AnimatePresence mode="wait">
              {loading ? (
                <tr key="loading">
                  <td colSpan="8" className="p-32">
                    <EstadoCargando />
                  </td>
                </tr>
              ) : hayDatos ? (
                currentData.map((res) => {
                  const d = getDatos(res)
                  return (
                    <tr key={res.id} className="hover:bg-white/[0.01]">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-luck-gold/10 flex items-center justify-center text-luck-gold border border-luck-gold/20">
                            <LuTrophy size={20} />
                          </div>
                          <div>
                            <p className="text-white font-bold">{d.cat.nombre || 'N/A'}</p>
                            <p className="text-[10px] text-zinc-500">
                              № {d.sorteo.numero || '---'} ({d.cifra.cantidad || 0} cifras)
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6 font-bold">
                        {d.sorteo.fechaSorteo || '---'}
                        <span className="block text-[10px] text-zinc-500">
                          {d.sorteo.horaSorteo || '---'}
                        </span>
                      </td>
                      <td className="p-6 font-black">${d.ventas.toFixed(2)}</td>
                      <td className="p-6 text-luck-gold font-black">${d.premio.toFixed(2)}</td>
                      <td className="p-6 font-black text-cyan-400">${d.pagado.toFixed(2)}</td>
                      <td className="p-6 font-black text-orange-400">${d.porPagar.toFixed(2)}</td>
                      <td className="p-6">
                        <div
                          className={`flex items-center gap-2 font-black ${d.util >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}
                        >
                          {d.util >= 0 ? <LuTrendingUp size={16} /> : <LuTrendingDown size={16} />} $
                          {d.util.toFixed(2)}
                        </div>
                      </td>
                      {/* flex dentro de un div para no romper el layout del <td> */}
                      <td className="p-6">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenDetalle(res)}
                            className="p-3 bg-zinc-900 rounded-xl text-zinc-400 hover:text-luck-gold"
                            title="Ver detalle"
                          >
                            <LuEye size={16} />
                          </button>
                          <button
                            onClick={() => handlePrepareFlyer(res)}
                            className="p-3 bg-zinc-900 rounded-xl text-emerald-400"
                            title="Generar flyer"
                          >
                            <LuImage size={16} />
                          </button>
                          <button
                            onClick={() => handleGenerarReporteGanadores(res)}
                            className="p-3 bg-zinc-900 rounded-xl text-blue-400"
                            title="Reporte de ganadores"
                          >
                            <LuFileText size={16} />
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => handleActualizarResultado(res)}
                              className="p-3 bg-zinc-900 rounded-xl text-yellow-500 hover:text-yellow-400 border border-yellow-500/20"
                              title="Recalcular resultado"
                            >
                              <LuRefreshCcw size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr key="empty">
                  <td colSpan="8">
                    <EstadoVacio />
                  </td>
                </tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
 
      {/* ===== VISTA TARJETAS (móvil y tablet) ===== */}
      <div className="lg:hidden">
        {loading ? (
          <EstadoCargando />
        ) : hayDatos ? (
          <div className="p-4 flex flex-col gap-4">
            {currentData.map((res) => {
              const d = getDatos(res)
              const positiva = d.util >= 0
              return (
                <div
                  key={res.id}
                  className="rounded-3xl border border-white/10 bg-black/30 p-5 flex flex-col gap-4"
                >
                  {/* Cabecera: sorteo + fecha */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-luck-gold/10 flex items-center justify-center text-luck-gold border border-luck-gold/20">
                        <LuTrophy size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-bold truncate">{d.cat.nombre || 'N/A'}</p>
                        <p className="text-[10px] text-zinc-500">
                          № {d.sorteo.numero || '---'} ({d.cifra.cantidad || 0} cifras)
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[12px] text-zinc-200 font-bold">
                        {d.sorteo.fechaSorteo || '---'}
                      </p>
                      <p className="text-[10px] text-zinc-500 font-mono">
                        {d.sorteo.horaSorteo || '---'}
                      </p>
                    </div>
                  </div>
 
                  {/* Montos */}
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/5">
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                      <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                        Ventas
                      </span>
                      <span className="text-white font-black text-sm">${d.ventas.toFixed(2)}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                      <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                        Monto premio
                      </span>
                      <span className="text-luck-gold font-black text-sm">${d.premio.toFixed(2)}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                      <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                        Pagado
                      </span>
                      <span className="text-cyan-400 font-black text-sm">${d.pagado.toFixed(2)}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                      <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                        Por pagar
                      </span>
                      <span className="text-orange-400 font-black text-sm">
                        ${d.porPagar.toFixed(2)}
                      </span>
                    </div>
                  </div>
 
                  {/* Utilidad neta */}
                  <div
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
                      positiva
                        ? 'bg-emerald-500/5 border-emerald-500/20'
                        : 'bg-rose-500/5 border-rose-500/20'
                    }`}
                  >
                    <span className="text-[9px] text-zinc-400 uppercase font-black tracking-widest">
                      Utilidad neta
                    </span>
                    <div
                      className={`flex items-center gap-2 font-black ${positiva ? 'text-emerald-400' : 'text-rose-400'}`}
                    >
                      {positiva ? <LuTrendingUp size={16} /> : <LuTrendingDown size={16} />}$
                      {d.util.toFixed(2)}
                    </div>
                  </div>
 
                  {/* Acciones */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleOpenDetalle(res)}
                      className="flex-1 min-w-[45%] flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-xl text-zinc-400 hover:text-luck-gold text-[10px] font-black uppercase tracking-widest"
                    >
                      <LuEye size={16} /> Detalle
                    </button>
                    <button
                      onClick={() => handlePrepareFlyer(res)}
                      className="flex-1 min-w-[45%] flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-xl text-emerald-400 text-[10px] font-black uppercase tracking-widest"
                    >
                      <LuImage size={16} /> Flyer
                    </button>
                    <button
                      onClick={() => handleGenerarReporteGanadores(res)}
                      className="flex-1 min-w-[45%] flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-xl text-blue-400 text-[10px] font-black uppercase tracking-widest"
                    >
                      <LuFileText size={16} /> Reporte
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => handleActualizarResultado(res)}
                        className="flex-1 min-w-[45%] flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-xl text-yellow-500 hover:text-yellow-400 border border-yellow-500/20 text-[10px] font-black uppercase tracking-widest"
                      >
                        <LuRefreshCcw size={16} /> Recalcular
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <EstadoVacio />
        )}
      </div>
 
      {/* ===== PAGINACIÓN ===== */}
      {totalPages > 1 && (
        <div className="mt-auto p-4 md:p-6 border-t border-white/5 bg-white/[0.01] flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center select-none">
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center sm:text-left order-2 sm:order-1">
            Página {currentPage} de {totalPages}
          </p>
          <div className="flex items-center justify-between sm:justify-end gap-3 order-1 sm:order-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              aria-label="Página anterior"
              className="p-3 sm:p-2.5 bg-zinc-900 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <LuChevronLeft size={20} />
            </button>
 
            {/* Números: solo desde sm */}
            <div className="hidden sm:flex gap-1 items-center">
              {pageNumbers.map((page, i) =>
                typeof page === 'number' ? (
                  <button
                    key={`p-${page}`}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-[10px] font-black ${currentPage === page ? 'bg-luck-gold text-black' : 'text-zinc-500 hover:bg-white/5'}`}
                  >
                    {page}
                  </button>
                ) : (
                  <span
                    key={`e-${i}`}
                    className="w-8 h-8 flex items-center justify-center text-zinc-600 text-[11px] font-black"
                  >
                    ...
                  </span>
                ),
              )}
            </div>
 
            {/* Indicador compacto en móvil */}
            <span className="sm:hidden text-xs font-black text-luck-gold">
              {currentPage} / {totalPages}
            </span>
 
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              aria-label="Página siguiente"
              className="p-3 sm:p-2.5 bg-zinc-900 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <LuChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
 
export default ResultadoTable
