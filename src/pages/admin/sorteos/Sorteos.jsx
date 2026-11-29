// import { catalogoAPI, cifraAPI, sorteoAPI } from '@/api/index.api'
// import SorteoModal from '@/components/SorteoModal'
// import Title from '@/components/Titlte'
// import usePaginationWindow from '@/hooks/usePaginationWindow'
// import { AnimatePresence, motion } from 'framer-motion'
// import { useEffect, useState } from 'react'
// import {
//   LuCalendar,
//   LuChevronLeft,
//   LuChevronRight,
//   LuClock,
//   LuGlobe,
//   LuInbox,
//   LuLayers,
//   LuPencil,
//   LuPlus,
//   LuSearch,
//   LuTrash2,
// } from 'react-icons/lu'
// import Swal from 'sweetalert2'

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.06 },
//   },
// }

// const rowVariants = {
//   hidden: { x: -15, opacity: 0 },
//   visible: {
//     x: 0,
//     opacity: 1,
//     transition: { duration: 0.4, ease: 'easeOut' },
//   },
//   exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } },
// }

// const Sorteos = () => {
//   const [loading, setLoading] = useState(false)
//   const [showModal, setShowModal] = useState(false)
//   const [selectedSorteo, setSelectedSorteo] = useState(null)

//   // Estados de filtros selectores (Añadido el estado de filtro por fecha)
//   const [catalogoFilter, setCatalogoFilter] = useState('Todos')
//   const [jornadaFilter, setJornadaFilter] = useState('Todos')
//   const [cifraFilter, setCifraFilter] = useState('Todos')
//   const [statusFilter, setStatusFilter] = useState('Todos')
//   const [dateFilter, setDateFilter] = useState('') // Formato YYYY-MM-DD o vacío

//   const [filterNUmero, setFilterNumero] = useState('')
//   const [debouncedNumero, setDebouncedNumero] = useState('')

//   const [sorteos, setSorteos] = useState([])
//   const [catalogos, setCatalogos] = useState([])
//   const [cifras, setCifras] = useState([])

//   // Variables de control de paginación del Servidor
//   const [currentPage, setCurrentPage] = useState(1)
//   const [totalPages, setTotalPages] = useState(1)
//   const [totalItems, setTotalItems] = useState(0)
//   const itemsPerPage = 5

//   const handleEdit = (sorteo) => {
//     setSelectedSorteo(sorteo)
//     setShowModal(true)
//   }

//   const handleDelete = async (id) => {
//     const result = await Swal.fire({
//       title: '¿Estás seguro?',
//       text: 'No podrás revertir esta acción',
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#F00',
//     })

//     if (result.isConfirmed) {
//       try {
//         const resp = await sorteoAPI.eliminar(id)
//         Swal.fire({
//           title: 'Eliminado',
//           icon: 'success',
//           text: resp.data?.message || 'Eliminación exitosa',
//         })
//         fetchDataSorteos()
//       } catch (error) {
//         const msg = error.response?.data?.message || 'No se pudo eliminar'
//         Swal.fire({ title: 'Error', text: msg, icon: 'error' })
//       }
//     }
//   }

//   // Usamos el hook pasándole la página actual y el total de páginas provisto por el servidor
//   const pageNumbers = usePaginationWindow(currentPage, totalPages)

//   // Carga independiente de Sorteos Paginados y Filtrados desde el Backend
//   const fetchDataSorteos = async () => {
//     setLoading(true)
//     try {
//       const params = {
//         page: currentPage,
//         limit: itemsPerPage,
//         CatalogoId: catalogoFilter,
//         jornada: jornadaFilter,
//         CifraId: cifraFilter,
//         estado: statusFilter,
//         fechaSorteo: dateFilter || undefined,
//         numero: debouncedNumero,
//       }

//       const respSorteos = await sorteoAPI.listarTodos(params)

//       setSorteos(respSorteos.data?.sorteos || [])
//       setTotalPages(respSorteos.data?.totalPages || 1)
//       setTotalItems(respSorteos.data?.totalItems || 0)
//     } catch (error) {
//       const msg =
//         error.response?.data?.message || 'Error al recuperar los sorteos'
//       Swal.fire({
//         icon: 'error',
//         title: 'Error en la consulta',
//         text: msg,
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Carga inicial estática para los componentes selectores de la matriz
//   const fetchFiltrosData = async () => {
//     try {
//       const [respCatalogos, respCifras] = await Promise.all([
//         catalogoAPI.listarTodos(),
//         cifraAPI.listarActivas(),
//       ])
//       setCatalogos(respCatalogos.data?.catalogos || [])
//       setCifras(respCifras.data?.cifras || [])
//     } catch (error) {
//       error
//     }
//   }

//   const calcularTotalPremios = (tickets) => {
//     if (!tickets || tickets.length === 0) return 0

//     // Convertimos a número (Number) y sumamos el campo montoTotalPremio
//     return tickets.reduce((acc, ticket) => {
//       return acc + (parseFloat(ticket.montoTotalPremio) || 0)
//     }, 0)
//   }

//   // Se ejecuta cada vez que cambia la página actual o se manipula algún filtro
//   useEffect(() => {
//     fetchDataSorteos()
//   }, [
//     currentPage,
//     catalogoFilter,
//     jornadaFilter,
//     cifraFilter,
//     statusFilter,
//     dateFilter,
//     debouncedNumero,
//   ])

//   // Resetear a página 1 automáticamente cuando cambie cualquier filtro
//   useEffect(() => {
//     setCurrentPage(1)
//   }, [
//     catalogoFilter,
//     jornadaFilter,
//     cifraFilter,
//     statusFilter,
//     dateFilter,
//     debouncedNumero,
//   ])

//   const handleSave = async (formData) => {
//     try {
//       let resp
//       const esEdicion = !!selectedSorteo?.id

//       if (esEdicion) {
//         resp = await sorteoAPI.actualizar(selectedSorteo.id, formData)
//         Swal.fire({
//           icon: 'success',
//           title: 'Sorteo Actualizado',
//           text: resp.data?.message || 'Los cambios se guardaron correctamente',
//         })
//       } else {
//         resp = await sorteoAPI.crear(formData)
//         Swal.fire({
//           icon: 'success',
//           title: 'Registro exitoso',
//           text: resp.data?.message || 'Se ha creado el sorteo con éxito',
//         })
//       }

//       setShowModal(false)
//       fetchDataSorteos()
//     } catch (error) {
//       const msg = error.response?.data?.message || 'Error al procesar el sorteo'
//       Swal.fire({
//         icon: 'error',
//         title: 'Se ha producido un error',
//         text: msg,
//       })
//     }
//   }

//   const formatCurrency = (val) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//     }).format(val || 0)
//   }

//   useEffect(() => {
//     fetchFiltrosData()
//   }, [])

//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedNumero(filterNUmero)
//     }, 500)

//     return () => {
//       clearTimeout(handler)
//     }
//   }, [filterNUmero])

//   return (
//     <motion.div initial="hidden" animate="visible" className="w-full pb-10">
//       <div className="flex justify-between items-center mb-10">
//         <Title
//           titulo="Gestión de Sorteos"
//           descripcion="Programación y control de eventos de lotería"
//         />
//         <motion.button
//           whileHover={{ scale: 1.02, backgroundColor: '#EAB308' }}
//           whileTap={{ scale: 0.98 }}
//           onClick={() => {
//             setSelectedSorteo(null)
//             setShowModal(true)
//           }}
//           className="bg-luck-gold text-black font-black py-3.5 px-6 rounded-2xl flex items-center gap-2 uppercase text-sm shadow-lg shadow-luck-gold/10 transition-colors"
//         >
//           <LuPlus size={20} strokeWidth={3} /> Programar Sorteo
//         </motion.button>
//       </div>

//       {/* MATRIZ DE FILTROS SELECTS MAS PEQUEÑOS - Ahora grid-cols-5 en lg */}
//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-[#111615] border border-white/5 p-5 rounded-3xl mb-8 flex flex-col gap-5"
//       >
//         <div className="flex flex-col gap-2">
//           <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider flex items-center gap-1">
//             <LuSearch size={10} /> Buscar por Código (Mín. 3 caracteres)
//           </label>
//           <div className="relative w-full">
//             <input
//               type="text"
//               placeholder="Ej: 333"
//               value={filterNUmero}
//               onChange={(e) => setFilterNumero(e.target.value)} // El cambio activa el useEffect del debounce
//               className="w-full bg-black/40 border border-white/5 text-white rounded-2xl py-4 px-6 text-sm font-medium focus:outline-none focus:border-luck-gold/30 transition-all placeholder:text-zinc-700 italic tracking-wide"
//             />
//             {loading && filterNUmero !== debouncedNumero && (
//               <div className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-luck-gold/20 border-t-luck-gold rounded-full animate-spin"></div>
//             )}
//           </div>
//         </div>

//         <div className="flex flex-wrap items-end gap-4">
//           {/* SELECT 1: POR JUEGO (CATÁLOGO) */}
//           <div className="flex-1 min-w-[150px] flex flex-col gap-2 relative">
//             <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
//               Catálogo
//             </label>
//             <div className="relative">
//               <select
//                 value={catalogoFilter}
//                 onChange={(e) => setCatalogoFilter(e.target.value)}
//                 className="w-full bg-black border border-white/10 text-white rounded-2xl py-3.5 px-4 text-xs focus:outline-none focus:border-luck-gold/50 transition-all cursor-pointer appearance-none"
//               >
//                 <option value="Todos" className="bg-[#1a1f1e] text-white">
//                   Todos los juegos
//                 </option>
//                 {catalogos.map((cat) => (
//                   <option
//                     key={cat.id}
//                     value={cat.id}
//                     className="bg-[#1a1f1e] text-white"
//                   >
//                     {cat.nombre}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* SELECT 2: POR JORNADA */}
//           <div className="flex-1 min-w-[150px] flex flex-col gap-2 relative">
//             <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
//               Jornadas
//             </label>
//             <div className="relative">
//               <select
//                 value={jornadaFilter}
//                 onChange={(e) => setJornadaFilter(e.target.value)}
//                 className="w-full bg-black border border-white/10 text-white rounded-2xl py-3.5 px-4 text-xs focus:outline-none focus:border-luck-gold/50 transition-all cursor-pointer appearance-none"
//               >
//                 <option value="Todos" className="bg-[#1a1f1e] text-white">
//                   Todas las jornadas
//                 </option>
//                 <option value="Mañanera" className="bg-[#1a1f1e] text-white">
//                   Mañanera
//                 </option>
//                 <option value="Matutina" className="bg-[#1a1f1e] text-white">
//                   Matutina
//                 </option>
//                 <option value="Vespertina" className="bg-[#1a1f1e] text-white">
//                   Vespertina
//                 </option>
//                 <option value="Nocturna" className="bg-[#1a1f1e] text-white">
//                   Nocturna
//                 </option>
//               </select>
//             </div>
//           </div>

//           {/* SELECT 3: POR CIFRAS */}
//           <div className="flex-1 min-w-[150px] flex flex-col gap-2 relative">
//             <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
//               Cifras
//             </label>
//             <div className="relative">
//               <select
//                 value={cifraFilter}
//                 onChange={(e) => setCifraFilter(e.target.value)}
//                 className="w-full bg-black border border-white/10 text-white rounded-2xl py-3.5 px-4 text-xs cursor-pointer focus:outline-none focus:border-luck-gold/50 appearance-none pr-10"
//               >
//                 <option value="Todos" className="bg-[#1a1f1e] text-white">
//                   Todas las cifras
//                 </option>
//                 {cifras.map((cif) => (
//                   <option
//                     key={cif.id}
//                     value={cif.id}
//                     className="bg-[#1a1f1e] text-white"
//                   >
//                     {cif.cantidad} Cifras
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* SELECT 4: POR ESTADO */}
//           <div className="flex-1 min-w-[150px] flex flex-col gap-2 relative">
//             <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
//               Estados
//             </label>
//             <div className="relative">
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="w-full bg-black border border-white/10 text-white rounded-2xl py-3.5 px-4 text-xs cursor-pointer focus:outline-none focus:border-luck-gold/50 appearance-none pr-10"
//               >
//                 <option value="Todos" className="bg-[#1a1f1e] text-white">
//                   Todos los estados
//                 </option>
//                 <option value="Abierto" className="bg-[#1a1f1e] text-white">
//                   Abierto
//                 </option>
//                 <option value="Cerrado" className="bg-[#1a1f1e] text-white">
//                   Cerrado
//                 </option>
//                 <option value="Finalizado" className="bg-[#1a1f1e] text-white">
//                   Finalizado
//                 </option>
//               </select>
//             </div>
//           </div>

//           {/* NUEVO FILTRO 5: POR FECHA */}
//           <div className="flex-1 min-w-[150px] flex flex-col gap-2 relative">
//             <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
//               Fecha Sorteo
//             </label>
//             <div className="relative group">
//               <input
//                 type="date"
//                 value={dateFilter}
//                 onChange={(e) => setDateFilter(e.target.value)}
//                 className="w-full bg-black border border-white/10 text-white rounded-2xl py-3.5 px-4 text-xs focus:outline-none focus:border-luck-gold/50 transition-all cursor-pointer appearance-none"
//               />
//               <LuCalendar
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none cursor-pointer"
//                 size={14}
//               />
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* CONTADOR EN BASE A DATA DEL SERVIDOR */}
//       <div className="mb-4 text-right pr-4 hidden lg:block">
//         <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
//           {totalItems} Sorteos filtrados
//         </span>
//       </div>

//       {/* Contenedor de Tabla y Paginación */}
//       <motion.div
//         variants={containerVariants}
//         className="bg-[#111615] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-white/[0.02] text-zinc-500 uppercase text-[11px] font-bold tracking-[0.15em]">
//                 <th className="p-7">Sorteo</th>
//                 <th className="p-7">Lotería / País</th>
//                 <th className="p-7 ">Configuración</th>
//                 <th className="p-7 text-center">Fecha</th>
//                 <th className="p-7 text-center">Estado</th>
//                 <th className="p-7 text-center">Tickets</th>
//                 <th className="p-7 text-center">Recaudado</th>
//                 <th className="p-7 text-center">Premios</th>
//                 <th className="p-7 text-center">Ganancias</th>
//                 <th className="p-7 text-center">Acciones</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-white/[0.03]">
//               <AnimatePresence mode="popLayout" initial={false}>
//                 {sorteos.length > 0 ? (
//                   sorteos.map((sorteo) => (
//                     <motion.tr
//                       key={sorteo.id}
//                       variants={rowVariants}
//                       layout
//                       className="group hover:bg-white/[0.01] transition-colors"
//                     >
//                       <td className="p-7">
//                         <div className="flex items-center gap-4">
//                           <motion.div
//                             whileHover={{ scale: 1.1, rotate: 5 }}
//                             className="w-12 h-12 rounded-2xl bg-luck-gold/10 border border-luck-gold/20 flex items-center justify-center text-luck-gold font-black text-sm shadow-inner"
//                           >
//                             #{sorteo.numero}
//                           </motion.div>
//                         </div>
//                       </td>
//                       <td className="p-7">
//                         <div className="flex flex-col gap-1">
//                           <span className="text-zinc-200 font-bold text-[13px] uppercase tracking-wide">
//                             {sorteo?.Catalogo?.nombre}
//                           </span>
//                           <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-black uppercase">
//                             <LuGlobe size={12} className="text-luck-gold/50" />{' '}
//                             {sorteo?.Catalogo?.pais}
//                           </div>
//                         </div>
//                       </td>
//                       <td className="p-7 ">
//                         <div className="flex flex-col gap-2 items-center">
//                           {/* Jornada */}
//                           <span className="text-zinc-400 font-black bg-zinc-950 px-3 py-1 rounded-lg border border-white/5 text-[9px] uppercase tracking-widest">
//                             {sorteo.jornada}
//                           </span>
//                           {/* Cifras */}
//                           <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold">
//                             <LuLayers size={12} className="text-luck-gold/50" />
//                             {sorteo?.Cifra?.cantidad} Cifras
//                           </div>
//                         </div>
//                       </td>
//                       <td className="p-7">
//                         <div className="flex flex-col gap-1.5">
//                           <div className="flex items-center gap-2 text-[12px] text-zinc-200 font-bold">
//                             <LuCalendar size={14} className="text-luck-gold" />{' '}
//                             {sorteo.fechaSorteo}
//                           </div>
//                           <div className="flex items-center gap-2 text-[11px] text-zinc-500 font-mono">
//                             <LuClock size={14} /> {sorteo.horaSorteo}
//                           </div>
//                         </div>
//                       </td>
//                       <td className="p-7 text-center">
//                         <span
//                           className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border ${sorteo.estado === 'Abierto'
//                             ? 'bg-green-500/5 text-green-500 border-green-500/20'
//                             : sorteo.estado === 'Cerrado'
//                               ? 'bg-orange-500/5 text-orange-500 border-orange-500/20'
//                               : 'bg-red-500/5 text-red-500 border-red-500/20'
//                             }`}
//                         >
//                           {sorteo.estado}
//                         </span>
//                       </td>

//                       <td className="p-7 text-center">
//                         <div className="flex flex-col items-center">
//                           <span className="text-white font-black text-lg">
//                             {sorteo?.Tickets?.filter(
//                               (ticket) =>
//                                 ticket.estado !== "Anulado" 
//                             ).length || 0}
//                           </span>
//                           <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
//                             Vendidos
//                           </span>
//                         </div>
//                       </td>

//                       <td className="p-7 text-center">
//                         <div className="inline-block bg-white/5 border border-white/5 px-4 py-2 rounded-2xl">
//                           <span className="text-luck-gold font-black text-sm font-mono">
//                             {formatCurrency(sorteo.montoRecaudado || 0.0)}
//                           </span>
//                         </div>
//                       </td>

//                       <td className="p-7 text-center">
//                         <span className="text-gray-300 font-black text-sm font-mono">
//                           {formatCurrency(calcularTotalPremios(sorteo.Tickets))}
//                         </span>
//                       </td>
//                       <td className="p-7 text-center">
//                         <span
//                           className={`${sorteo.montoRecaudado - calcularTotalPremios(sorteo.Tickets) >= 0 ? 'text-green-400' : 'text-red-400'} font-black text-sm font-mono`}
//                         >
//                           {formatCurrency(
//                             sorteo.montoRecaudado -
//                             calcularTotalPremios(sorteo.Tickets),
//                           )}
//                         </span>
//                       </td>

//                       <td className="p-7">
//                         <div className="flex justify-end gap-3">
//                           <motion.button
//                             whileHover={{
//                               scale: 1.1,
//                               backgroundColor: 'rgba(255,255,255,0.05)',
//                             }}
//                             whileTap={{ scale: 0.9 }}
//                             onClick={() => handleEdit(sorteo)}
//                             className="p-3 bg-zinc-900/50 border border-white/5 rounded-xl text-zinc-400 hover:text-luck-gold transition-colors"
//                           >
//                             <LuPencil size={18} />
//                           </motion.button>
//                           <motion.button
//                             whileHover={{
//                               scale: 1.1,
//                               backgroundColor: 'rgba(239,68,68,0.1)',
//                             }}
//                             whileTap={{ scale: 0.9 }}
//                             className="p-3 bg-zinc-900/50 border border-white/5 rounded-xl text-zinc-400 hover:text-red-500 transition-colors"
//                             onClick={() => handleDelete(sorteo.id)}
//                           >
//                             <LuTrash2 size={18} />
//                           </motion.button>
//                         </div>
//                       </td>
//                     </motion.tr>
//                   ))
//                 ) : (
//                   <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//                     <td colSpan="10" className="p-32 text-center">
//                       <div className="flex flex-col items-center justify-center opacity-20">
//                         <LuInbox size={60} className="mb-4 text-luck-gold" />
//                         <p className="text-xs font-black uppercase tracking-[0.4em] text-white">
//                           No se encontraron sorteos
//                         </p>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 )}
//               </AnimatePresence>
//             </tbody>
//           </table>
//         </div>

//         {/* --- PAGINACIÓN CON EL HOOK INTEGRADO --- */}
//         {totalPages > 1 && (
//           <div className="p-6 border-t border-white/5 bg-white/[0.01] flex justify-between items-center select-none">
//             <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
//               Página {currentPage} de {totalPages}
//             </p>
//             <div className="flex items-center gap-3">
//               <button
//                 disabled={currentPage === 1}
//                 onClick={() => setCurrentPage((p) => p - 1)}
//                 className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-10 disabled:hover:text-zinc-500 transition-all cursor-pointer"
//               >
//                 <LuChevronLeft size={20} />
//               </button>

//               <div className="flex gap-1 items-center">
//                 {pageNumbers.map((page, index) => {
//                   if (page === 'ellipsis-left' || page === 'ellipsis-right') {
//                     return (
//                       <span
//                         key={`ellipsis-${index}`}
//                         className="w-8 h-8 flex items-center justify-center text-zinc-600 text-[11px] font-black"
//                       >
//                         ...
//                       </span>
//                     )
//                   }
//                   return (
//                     <button
//                       key={page}
//                       onClick={() => setCurrentPage(page)}
//                       className={`w-8 h-8 rounded-lg text-[10px] font-black transition-all cursor-pointer ${currentPage === page
//                         ? 'bg-luck-gold text-black'
//                         : 'text-zinc-500 hover:bg-white/5'
//                         }`}
//                     >
//                       {page}
//                     </button>
//                   )
//                 })}
//               </div>

//               <button
//                 disabled={currentPage === totalPages}
//                 onClick={() => setCurrentPage((p) => p + 1)}
//                 className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-10 disabled:hover:text-zinc-500 transition-all cursor-pointer"
//               >
//                 <LuChevronRight size={20} />
//               </button>
//             </div>
//           </div>
//         )}
//       </motion.div>

//       <SorteoModal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         initialData={selectedSorteo}
//         catalogos={catalogos}
//         cifras={cifras}
//         onSave={handleSave}
//       />
//     </motion.div>
//   )
// }

// export default Sorteos

import { catalogoAPI, cifraAPI, sorteoAPI } from '@/api/index.api'
import SorteoModal from '@/components/SorteoModal'
import Title from '@/components/Titlte'
import usePaginationWindow from '@/hooks/usePaginationWindow'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  LuCalendar,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
  LuGlobe,
  LuInbox,
  LuLayers,
  LuPencil,
  LuPlus,
  LuSearch,
  LuTrash2,
} from 'react-icons/lu'
import Swal from 'sweetalert2'
 
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}
 
const rowVariants = {
  hidden: { x: -15, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } },
}
 
// Estilos compartidos entre tabla y tarjetas
const claseEstado = (estado) =>
  estado === 'Abierto'
    ? 'bg-green-500/5 text-green-500 border-green-500/20'
    : estado === 'Cerrado'
      ? 'bg-orange-500/5 text-orange-500 border-orange-500/20'
      : 'bg-red-500/5 text-red-500 border-red-500/20'
 
const inputBase =
  'w-full min-w-0 bg-black border border-white/10 text-white rounded-2xl py-3.5 px-3 md:px-4 text-xs focus:outline-none focus:border-luck-gold/50 transition-all cursor-pointer appearance-none'
 
const Sorteos = () => {
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [selectedSorteo, setSelectedSorteo] = useState(null)
 
  const [catalogoFilter, setCatalogoFilter] = useState('Todos')
  const [jornadaFilter, setJornadaFilter] = useState('Todos')
  const [cifraFilter, setCifraFilter] = useState('Todos')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [dateFilter, setDateFilter] = useState('')
 
  const [filterNUmero, setFilterNumero] = useState('')
  const [debouncedNumero, setDebouncedNumero] = useState('')
 
  const [sorteos, setSorteos] = useState([])
  const [catalogos, setCatalogos] = useState([])
  const [cifras, setCifras] = useState([])
 
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const itemsPerPage = 5
 
  const handleEdit = (sorteo) => {
    setSelectedSorteo(sorteo)
    setShowModal(true)
  }
 
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'No podrás revertir esta acción',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#F00',
    })
 
    if (result.isConfirmed) {
      try {
        const resp = await sorteoAPI.eliminar(id)
        Swal.fire({
          title: 'Eliminado',
          icon: 'success',
          text: resp.data?.message || 'Eliminación exitosa',
        })
        fetchDataSorteos()
      } catch (error) {
        const msg = error.response?.data?.message || 'No se pudo eliminar'
        Swal.fire({ title: 'Error', text: msg, icon: 'error' })
      }
    }
  }
 
  const pageNumbers = usePaginationWindow(currentPage, totalPages)
 
  const fetchDataSorteos = async () => {
    setLoading(true)
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        CatalogoId: catalogoFilter,
        jornada: jornadaFilter,
        CifraId: cifraFilter,
        estado: statusFilter,
        fechaSorteo: dateFilter || undefined,
        numero: debouncedNumero,
      }
 
      const respSorteos = await sorteoAPI.listarTodos(params)
 
      setSorteos(respSorteos.data?.sorteos || [])
      setTotalPages(respSorteos.data?.totalPages || 1)
      setTotalItems(respSorteos.data?.totalItems || 0)
    } catch (error) {
      const msg =
        error.response?.data?.message || 'Error al recuperar los sorteos'
      Swal.fire({
        icon: 'error',
        title: 'Error en la consulta',
        text: msg,
      })
    } finally {
      setLoading(false)
    }
  }
 
  const fetchFiltrosData = async () => {
    try {
      const [respCatalogos, respCifras] = await Promise.all([
        catalogoAPI.listarTodos(),
        cifraAPI.listarActivas(),
      ])
      setCatalogos(respCatalogos.data?.catalogos || [])
      setCifras(respCifras.data?.cifras || [])
    } catch (error) {
      error
    }
  }
 
  const calcularTotalPremios = (tickets) => {
    if (!tickets || tickets.length === 0) return 0
    return tickets.reduce((acc, ticket) => {
      return acc + (parseFloat(ticket.montoTotalPremio) || 0)
    }, 0)
  }
 
  // Métricas calculadas una sola vez por sorteo (se usan en tabla y tarjetas)
  const getMetricas = (sorteo) => {
    const premios = calcularTotalPremios(sorteo.Tickets)
    const recaudado = parseFloat(sorteo.montoRecaudado) || 0
    const vendidos =
      sorteo?.Tickets?.filter((t) => t.estado !== 'Anulado').length || 0
    return { premios, recaudado, vendidos, ganancia: recaudado - premios }
  }
 
  useEffect(() => {
    fetchDataSorteos()
  }, [
    currentPage,
    catalogoFilter,
    jornadaFilter,
    cifraFilter,
    statusFilter,
    dateFilter,
    debouncedNumero,
  ])
 
  useEffect(() => {
    setCurrentPage(1)
  }, [
    catalogoFilter,
    jornadaFilter,
    cifraFilter,
    statusFilter,
    dateFilter,
    debouncedNumero,
  ])
 
  const handleSave = async (formData) => {
    try {
      let resp
      const esEdicion = !!selectedSorteo?.id
 
      if (esEdicion) {
        resp = await sorteoAPI.actualizar(selectedSorteo.id, formData)
        Swal.fire({
          icon: 'success',
          title: 'Sorteo Actualizado',
          text: resp.data?.message || 'Los cambios se guardaron correctamente',
        })
      } else {
        resp = await sorteoAPI.crear(formData)
        Swal.fire({
          icon: 'success',
          title: 'Registro exitoso',
          text: resp.data?.message || 'Se ha creado el sorteo con éxito',
        })
      }
 
      setShowModal(false)
      fetchDataSorteos()
    } catch (error) {
      const msg = error.response?.data?.message || 'Error al procesar el sorteo'
      Swal.fire({
        icon: 'error',
        title: 'Se ha producido un error',
        text: msg,
      })
    }
  }
 
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(val || 0)
  }
 
  useEffect(() => {
    fetchFiltrosData()
  }, [])
 
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedNumero(filterNUmero)
    }, 500)
 
    return () => {
      clearTimeout(handler)
    }
  }, [filterNUmero])
 
  const optionCls = 'bg-[#1a1f1e] text-white'
 
  const EstadoVacio = () => (
    <div className="flex flex-col items-center justify-center opacity-20 py-16 lg:p-32">
      <LuInbox size={60} className="mb-4 text-luck-gold" />
      <p className="text-xs font-black uppercase tracking-[0.4em] text-white text-center">
        No se encontraron sorteos
      </p>
    </div>
  )
 
  return (
    <motion.div initial="hidden" animate="visible" className="w-full pb-10">
      {/* CABECERA */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 md:mb-10 gap-4">
        <Title
          titulo="Gestión de Sorteos"
          descripcion="Programación y control de eventos de lotería"
        />
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: '#EAB308' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setSelectedSorteo(null)
            setShowModal(true)
          }}
          className="w-full md:w-auto justify-center bg-luck-gold text-black font-black py-3.5 px-6 rounded-2xl flex items-center gap-2 uppercase text-sm shadow-lg shadow-luck-gold/10 transition-colors"
        >
          <LuPlus size={20} strokeWidth={3} /> Programar Sorteo
        </motion.button>
      </div>
 
      {/* FILTROS */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#111615] border border-white/5 p-4 md:p-5 rounded-3xl mb-4 md:mb-6 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider flex items-center gap-1">
            <LuSearch size={10} /> Buscar por Código (Mín. 3 caracteres)
          </label>
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Ej: 333"
              value={filterNUmero}
              onChange={(e) => setFilterNumero(e.target.value)}
              className="w-full bg-black/40 border border-white/5 text-white rounded-2xl py-4 px-5 md:px-6 text-sm font-medium focus:outline-none focus:border-luck-gold/30 transition-all placeholder:text-zinc-700 italic tracking-wide"
            />
            {loading && filterNUmero !== debouncedNumero && (
              <div className="absolute right-5 md:right-6 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-luck-gold/20 border-t-luck-gold rounded-full animate-spin"></div>
            )}
          </div>
        </div>
 
        {/* Móvil: cuadrícula de 2 columnas. lg+: fila flexible como antes */}
        <div className="grid grid-cols-2 lg:flex lg:flex-wrap items-end gap-3 md:gap-4">
          {/* Catálogo (ocupa las 2 columnas en móvil) */}
          <div className="col-span-2 lg:col-span-1 min-w-0 lg:flex-1 lg:min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
              Catálogo
            </label>
            <select
              value={catalogoFilter}
              onChange={(e) => setCatalogoFilter(e.target.value)}
              className={inputBase}
            >
              <option value="Todos" className={optionCls}>
                Todos los juegos
              </option>
              {catalogos.map((cat) => (
                <option key={cat.id} value={cat.id} className={optionCls}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>
 
          {/* Jornadas */}
          <div className="min-w-0 lg:flex-1 lg:min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
              Jornadas
            </label>
            <select
              value={jornadaFilter}
              onChange={(e) => setJornadaFilter(e.target.value)}
              className={inputBase}
            >
              <option value="Todos" className={optionCls}>
                Todas
              </option>
              <option value="Mañanera" className={optionCls}>
                Mañanera
              </option>
              <option value="Matutina" className={optionCls}>
                Matutina
              </option>
              <option value="Vespertina" className={optionCls}>
                Vespertina
              </option>
              <option value="Nocturna" className={optionCls}>
                Nocturna
              </option>
            </select>
          </div>
 
          {/* Cifras */}
          <div className="min-w-0 lg:flex-1 lg:min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
              Cifras
            </label>
            <select
              value={cifraFilter}
              onChange={(e) => setCifraFilter(e.target.value)}
              className={inputBase}
            >
              <option value="Todos" className={optionCls}>
                Todas
              </option>
              {cifras.map((cif) => (
                <option key={cif.id} value={cif.id} className={optionCls}>
                  {cif.cantidad} Cifras
                </option>
              ))}
            </select>
          </div>
 
          {/* Estados */}
          <div className="min-w-0 lg:flex-1 lg:min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
              Estados
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={inputBase}
            >
              <option value="Todos" className={optionCls}>
                Todos
              </option>
              <option value="Abierto" className={optionCls}>
                Abierto
              </option>
              <option value="Cerrado" className={optionCls}>
                Cerrado
              </option>
              <option value="Finalizado" className={optionCls}>
                Finalizado
              </option>
            </select>
          </div>
 
          {/* Fecha */}
          <div className="min-w-0 lg:flex-1 lg:min-w-[150px] flex flex-col gap-2">
            <label className="text-[9px] font-black uppercase text-zinc-500 tracking-wider">
              Fecha Sorteo
            </label>
            <div className="relative">
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className={inputBase}
              />
              <LuCalendar
                className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none"
                size={14}
              />
            </div>
          </div>
        </div>
      </motion.div>
 
      {/* CONTADOR (ahora visible en todos los tamaños) */}
      <div className="mb-4 text-center md:text-right md:pr-4">
        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
          {totalItems} Sorteos filtrados
        </span>
      </div>
 
      {/* LISTADO */}
      <motion.div
        variants={containerVariants}
        className="bg-[#111615] border border-white/10 rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col"
      >
        {/* ===== VISTA TABLA (lg en adelante: son 10 columnas) ===== */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] text-zinc-500 uppercase text-[11px] font-bold tracking-[0.15em]">
                <th className="p-7">Sorteo</th>
                <th className="p-7">Lotería / País</th>
                <th className="p-7 ">Configuración</th>
                <th className="p-7 text-center">Fecha</th>
                <th className="p-7 text-center">Estado</th>
                <th className="p-7 text-center">Tickets</th>
                <th className="p-7 text-center">Recaudado</th>
                <th className="p-7 text-center">Premios</th>
                <th className="p-7 text-center">Ganancias</th>
                <th className="p-7 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              <AnimatePresence mode="popLayout" initial={false}>
                {sorteos.length > 0 ? (
                  sorteos.map((sorteo) => {
                    const m = getMetricas(sorteo)
                    return (
                      <motion.tr
                        key={sorteo.id}
                        variants={rowVariants}
                        layout
                        className="group hover:bg-white/[0.01] transition-colors"
                      >
                        <td className="p-7">
                          <div className="flex items-center gap-4">
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className="w-12 h-12 rounded-2xl bg-luck-gold/10 border border-luck-gold/20 flex items-center justify-center text-luck-gold font-black text-sm shadow-inner"
                            >
                              #{sorteo.numero}
                            </motion.div>
                          </div>
                        </td>
                        <td className="p-7">
                          <div className="flex flex-col gap-1">
                            <span className="text-zinc-200 font-bold text-[13px] uppercase tracking-wide">
                              {sorteo?.Catalogo?.nombre}
                            </span>
                            <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-black uppercase">
                              <LuGlobe size={12} className="text-luck-gold/50" />{' '}
                              {sorteo?.Catalogo?.pais}
                            </div>
                          </div>
                        </td>
                        <td className="p-7 ">
                          <div className="flex flex-col gap-2 items-center">
                            <span className="text-zinc-400 font-black bg-zinc-950 px-3 py-1 rounded-lg border border-white/5 text-[9px] uppercase tracking-widest">
                              {sorteo.jornada}
                            </span>
                            <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold">
                              <LuLayers size={12} className="text-luck-gold/50" />
                              {sorteo?.Cifra?.cantidad} Cifras
                            </div>
                          </div>
                        </td>
                        <td className="p-7">
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 text-[12px] text-zinc-200 font-bold">
                              <LuCalendar size={14} className="text-luck-gold" />{' '}
                              {sorteo.fechaSorteo}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-zinc-500 font-mono">
                              <LuClock size={14} /> {sorteo.horaSorteo}
                            </div>
                          </div>
                        </td>
                        <td className="p-7 text-center">
                          <span
                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter border ${claseEstado(sorteo.estado)}`}
                          >
                            {sorteo.estado}
                          </span>
                        </td>
                        <td className="p-7 text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-white font-black text-lg">
                              {m.vendidos}
                            </span>
                            <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                              Vendidos
                            </span>
                          </div>
                        </td>
                        <td className="p-7 text-center">
                          <div className="inline-block bg-white/5 border border-white/5 px-4 py-2 rounded-2xl">
                            <span className="text-luck-gold font-black text-sm font-mono">
                              {formatCurrency(m.recaudado)}
                            </span>
                          </div>
                        </td>
                        <td className="p-7 text-center">
                          <span className="text-gray-300 font-black text-sm font-mono">
                            {formatCurrency(m.premios)}
                          </span>
                        </td>
                        <td className="p-7 text-center">
                          <span
                            className={`${m.ganancia >= 0 ? 'text-green-400' : 'text-red-400'} font-black text-sm font-mono`}
                          >
                            {formatCurrency(m.ganancia)}
                          </span>
                        </td>
                        <td className="p-7">
                          <div className="flex justify-end gap-3">
                            <motion.button
                              whileHover={{
                                scale: 1.1,
                                backgroundColor: 'rgba(255,255,255,0.05)',
                              }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleEdit(sorteo)}
                              className="p-3 bg-zinc-900/50 border border-white/5 rounded-xl text-zinc-400 hover:text-luck-gold transition-colors"
                              title="Editar"
                            >
                              <LuPencil size={18} />
                            </motion.button>
                            <motion.button
                              whileHover={{
                                scale: 1.1,
                                backgroundColor: 'rgba(239,68,68,0.1)',
                              }}
                              whileTap={{ scale: 0.9 }}
                              className="p-3 bg-zinc-900/50 border border-white/5 rounded-xl text-zinc-400 hover:text-red-500 transition-colors"
                              onClick={() => handleDelete(sorteo.id)}
                              title="Eliminar"
                            >
                              <LuTrash2 size={18} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    )
                  })
                ) : (
                  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <td colSpan="10">
                      <EstadoVacio />
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
 
        {/* ===== VISTA TARJETAS (móvil y tablet) ===== */}
        <div className="lg:hidden">
          {sorteos.length > 0 ? (
            <div className="p-4 flex flex-col gap-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {sorteos.map((sorteo) => {
                  const m = getMetricas(sorteo)
                  return (
                    <motion.div
                      key={sorteo.id}
                      variants={rowVariants}
                      layout
                      className="rounded-3xl border border-white/10 bg-black/30 p-5 flex flex-col gap-4"
                    >
                      {/* Cabecera: número + lotería + estado */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 shrink-0 rounded-2xl bg-luck-gold/10 border border-luck-gold/20 flex items-center justify-center text-luck-gold font-black text-sm">
                            #{sorteo.numero}
                          </div>
                          <div className="flex flex-col gap-1 min-w-0">
                            <span className="text-zinc-200 font-bold text-[13px] uppercase tracking-wide truncate">
                              {sorteo?.Catalogo?.nombre}
                            </span>
                            <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-black uppercase">
                              <LuGlobe size={12} className="text-luck-gold/50" />
                              {sorteo?.Catalogo?.pais}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border ${claseEstado(sorteo.estado)}`}
                        >
                          {sorteo.estado}
                        </span>
                      </div>
 
                      {/* Configuración + fecha */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="text-zinc-400 font-black bg-zinc-950 px-3 py-1 rounded-lg border border-white/5 text-[9px] uppercase tracking-widest">
                          {sorteo.jornada}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold">
                          <LuLayers size={12} className="text-luck-gold/50" />
                          {sorteo?.Cifra?.cantidad} Cifras
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-zinc-200 font-bold">
                          <LuCalendar size={13} className="text-luck-gold" />
                          {sorteo.fechaSorteo}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono">
                          <LuClock size={13} /> {sorteo.horaSorteo}
                        </div>
                      </div>
 
                      {/* Métricas */}
                      <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/5">
                        <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                          <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                            Tickets vendidos
                          </span>
                          <span className="text-white font-black text-lg">
                            {m.vendidos}
                          </span>
                        </div>
                        <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                          <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                            Recaudado
                          </span>
                          <span className="text-luck-gold font-black text-sm font-mono break-all">
                            {formatCurrency(m.recaudado)}
                          </span>
                        </div>
                        <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                          <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                            Premios
                          </span>
                          <span className="text-gray-300 font-black text-sm font-mono break-all">
                            {formatCurrency(m.premios)}
                          </span>
                        </div>
                        <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col gap-0.5">
                          <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">
                            Ganancias
                          </span>
                          <span
                            className={`${m.ganancia >= 0 ? 'text-green-400' : 'text-red-400'} font-black text-sm font-mono break-all`}
                          >
                            {formatCurrency(m.ganancia)}
                          </span>
                        </div>
                      </div>
 
                      {/* Acciones */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleEdit(sorteo)}
                          className="flex items-center justify-center gap-2 py-3 bg-zinc-900/60 border border-white/5 rounded-xl text-zinc-400 hover:text-luck-gold transition-colors text-[10px] font-black uppercase tracking-widest"
                        >
                          <LuPencil size={16} /> Editar
                        </button>
                        <button
                          onClick={() => handleDelete(sorteo.id)}
                          className="flex items-center justify-center gap-2 py-3 bg-zinc-900/60 border border-white/5 rounded-xl text-zinc-400 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-widest"
                        >
                          <LuTrash2 size={16} /> Eliminar
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          ) : (
            <EstadoVacio />
          )}
        </div>
 
        {/* --- PAGINACIÓN --- */}
        {totalPages > 1 && (
          <div className="p-4 md:p-6 border-t border-white/5 bg-white/[0.01] flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center select-none">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center sm:text-left order-2 sm:order-1">
              Página {currentPage} de {totalPages}
            </p>
            <div className="flex items-center justify-between sm:justify-end gap-3 order-1 sm:order-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                aria-label="Página anterior"
                className="p-3 sm:p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-10 disabled:hover:text-zinc-500 transition-all cursor-pointer"
              >
                <LuChevronLeft size={20} />
              </button>
 
              {/* Números: solo desde sm */}
              <div className="hidden sm:flex gap-1 items-center">
                {pageNumbers.map((page, index) => {
                  if (page === 'ellipsis-left' || page === 'ellipsis-right') {
                    return (
                      <span
                        key={`ellipsis-${index}`}
                        className="w-8 h-8 flex items-center justify-center text-zinc-600 text-[11px] font-black"
                      >
                        ...
                      </span>
                    )
                  }
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                        currentPage === page
                          ? 'bg-luck-gold text-black'
                          : 'text-zinc-500 hover:bg-white/5'
                      }`}
                    >
                      {page}
                    </button>
                  )
                })}
              </div>
 
              {/* Indicador compacto en móvil */}
              <span className="sm:hidden text-xs font-black text-luck-gold">
                {currentPage} / {totalPages}
              </span>
 
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                aria-label="Página siguiente"
                className="p-3 sm:p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-zinc-500 hover:text-luck-gold disabled:opacity-10 disabled:hover:text-zinc-500 transition-all cursor-pointer"
              >
                <LuChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </motion.div>
 
      <SorteoModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        initialData={selectedSorteo}
        catalogos={catalogos}
        cifras={cifras}
        onSave={handleSave}
      />
    </motion.div>
  )
}
 
export default Sorteos
