// import { AnimatePresence, motion } from "framer-motion"
// import { LuClover, LuLayers, LuPencil } from "react-icons/lu"

// const SuerteTable = ({
//   filteredSuertes,
//   handleEdit,A


// }) => {
//   return (
//     <div className="bg-[#111615] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
//       <table className="w-full text-left border-collapse">
//         <thead>
//           <tr className="bg-white/[0.02] text-zinc-500 uppercase text-[11px] font-bold tracking-[0.15em]">
//             <th className="p-7 pl-10">Nivel de Suerte</th>
//             <th className="p-7 text-center">Premio en este Punto</th>
//             <th className="p-7 text-center">Estado</th>
//             <th className="p-7 text-right pr-10">Acciones</th>
//           </tr>
//         </thead>
//         <tbody className="divide-y divide-white/[0.03]">
//           <AnimatePresence mode="wait">
//             {filteredSuertes.length > 0 ? (
//               filteredSuertes.map((suerte) => (
//                 <motion.tr
//                   key={suerte.id}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   className="group hover:bg-white/[0.01] transition-colors"
//                 >
//                   <td className="p-7 pl-10 font-black text-white uppercase text-sm italic flex items-center gap-3">
//                     <div className="w-2 h-2 rounded-full bg-luck-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
//                     {suerte.descripcion}
//                   </td>
//                   <td className="p-7 text-center font-mono text-luck-gold font-black text-lg">
//                     ${suerte.premio}
//                   </td>
//                   <td className="p-7 text-center">
//                     <span
//                       className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase border ${suerte.activo
//                         ? 'bg-green-500/5 text-green-500 border-green-500/20'
//                         : 'bg-red-500/5 text-red-500 border-red-500/20'
//                         }`}
//                     >
//                       {suerte.activo ? 'Activo' : 'Inactivo'}
//                     </span>
//                   </td>
//                   <td className="p-7 pr-10 text-right">
//                     <div className="flex justify-end gap-2">
//                       <button
//                         onClick={() => handleEdit(suerte)}
//                         className="p-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold transition-all"
//                       >
//                         <LuPencil size={16} />
//                       </button>
//                     </div>
//                   </td>
//                 </motion.tr>
//               ))
//             ) : (
//               <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//                 <td colSpan="4" className="p-32 text-center">
//                   <div className="flex flex-col items-center justify-center">
//                     <div className="relative mb-6">
//                       <LuClover size={60} className="text-zinc-800" />
//                       <LuLayers
//                         size={24}
//                         className="absolute -bottom-2 -right-2 text-luck-gold/40"
//                       />
//                     </div>
//                     <h3 className="text-white font-black uppercase tracking-[0.3em] text-xs mb-2">
//                       Sin configuración de premios
//                     </h3>
//                     <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest max-w-[250px] mx-auto leading-relaxed">
//                       No se encontraron premios para el punto de venta y categoría seleccionados.
//                     </p>
//                   </div>
//                 </td>
//               </motion.tr>
//             )}
//           </AnimatePresence>
//         </tbody>
//       </table>
//     </div>
//   )
// }

// export default SuerteTable
import { AnimatePresence, motion } from 'framer-motion'
import { LuClover, LuLayers, LuPencil } from 'react-icons/lu'
 
const claseEstado = (activo) =>
  activo
    ? 'bg-green-500/5 text-green-500 border-green-500/20'
    : 'bg-red-500/5 text-red-500 border-red-500/20'
 
const EstadoVacio = () => (
  <div className="flex flex-col items-center justify-center py-16 px-6 md:p-32 text-center">
    <div className="relative mb-6">
      <LuClover size={60} className="text-zinc-800" />
      <LuLayers
        size={24}
        className="absolute -bottom-2 -right-2 text-luck-gold/40"
      />
    </div>
    <h3 className="text-white font-black uppercase tracking-[0.3em] text-xs mb-2">
      Sin configuración de premios
    </h3>
    <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest max-w-[250px] mx-auto leading-relaxed">
      No se encontraron premios para el punto de venta y categoría seleccionados.
    </p>
  </div>
)
 
const SuerteTable = ({ filteredSuertes, handleEdit }) => {
  const hayDatos = filteredSuertes.length > 0
 
  return (
    <div className="bg-[#111615] border border-white/10 rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl">
      {/* ===== VISTA TABLA (md en adelante) ===== */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] text-zinc-500 uppercase text-[11px] font-bold tracking-[0.15em]">
              <th className="p-7 pl-10">Nivel de Suerte</th>
              <th className="p-7 text-center">Premio en este Punto</th>
              <th className="p-7 text-center">Estado</th>
              <th className="p-7 text-right pr-10">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            <AnimatePresence mode="wait">
              {hayDatos ? (
                filteredSuertes.map((suerte) => (
                  <motion.tr
                    key={suerte.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="group hover:bg-white/[0.01] transition-colors"
                  >
                    {/* flex dentro de un div para no romper el layout del <td> */}
                    <td className="p-7 pl-10">
                      <div className="flex items-center gap-3 font-black text-white uppercase text-sm italic">
                        <div className="w-2 h-2 shrink-0 rounded-full bg-luck-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                        {suerte.descripcion}
                      </div>
                    </td>
                    <td className="p-7 text-center font-mono text-luck-gold font-black text-lg">
                      ${suerte.premio}
                    </td>
                    <td className="p-7 text-center">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase border ${claseEstado(suerte.activo)}`}
                      >
                        {suerte.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="p-7 pr-10 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(suerte)}
                          className="p-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold transition-all"
                          title="Editar suerte"
                        >
                          <LuPencil size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td colSpan="4">
                    <EstadoVacio />
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
 
      {/* ===== VISTA TARJETAS (solo móvil) ===== */}
      <div className="md:hidden">
        {hayDatos ? (
          <div className="p-4 flex flex-col gap-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredSuertes.map((suerte) => (
                <motion.div
                  key={suerte.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-3xl border border-white/10 bg-black/30 p-5 flex flex-col gap-4"
                >
                  {/* Nombre + estado */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-2 h-2 shrink-0 rounded-full bg-luck-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                      <span className="font-black text-white uppercase text-sm italic break-words">
                        {suerte.descripcion}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-[9px] font-black uppercase border ${claseEstado(suerte.activo)}`}
                    >
                      {suerte.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
 
                  {/* Premio + editar */}
                  <div className="flex items-end justify-between gap-3 pt-4 border-t border-white/5">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">
                        Premio en este punto
                      </span>
                      <span className="font-mono text-luck-gold font-black text-2xl">
                        ${suerte.premio}
                      </span>
                    </div>
                    <button
                      onClick={() => handleEdit(suerte)}
                      className="flex items-center gap-2 px-4 py-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-400 hover:text-luck-gold transition-all text-[10px] font-black uppercase tracking-widest"
                    >
                      <LuPencil size={16} /> Editar
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <EstadoVacio />
        )}
      </div>
    </div>
  )
}
 
export default SuerteTable
