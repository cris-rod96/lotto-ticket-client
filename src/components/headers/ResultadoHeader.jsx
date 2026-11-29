// import { motion } from 'framer-motion'
// import { LuPlus } from 'react-icons/lu'
// import Title from '../Titlte'

// const ResultadoHeader = ({ setShowModal }) => {
//   return (
//     <div className="flex justify-between items-end mb-8">
//       <Title
//         titulo="Historial de Resultados"
//         descripcion="Monitoreo de ventas, premios y utilidad neta por sorteo"
//       />
//       <motion.button
//         whileHover={{ scale: 1.02 }}
//         whileTap={{ scale: 0.98 }}
//         onClick={() => setShowModal(true)}
//         className="bg-luck-gold hover:bg-yellow-600 text-black font-black py-3 px-6 rounded-2xl flex items-center gap-2 transition-all uppercase italic text-sm shadow-lg shadow-luck-gold/20"
//       >
//         <LuPlus size={20} /> Registrar Resultado
//       </motion.button>
//     </div>
//   )
// }

// export default ResultadoHeader
import { motion } from 'framer-motion'
import { LuPlus } from 'react-icons/lu'
import Title from '../Titlte'
 
const ResultadoHeader = ({ setShowModal }) => {
  return (
    // Móvil: título arriba y botón a todo el ancho. md+: en fila
    <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 md:mb-8 gap-4">
      <Title
        titulo="Historial de Resultados"
        descripcion="Monitoreo de ventas, premios y utilidad neta por sorteo"
      />
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowModal(true)}
        className="w-full md:w-auto justify-center bg-luck-gold hover:bg-yellow-600 text-black font-black py-3.5 md:py-3 px-6 rounded-2xl flex items-center gap-2 transition-all uppercase italic text-sm shadow-lg shadow-luck-gold/20"
      >
        <LuPlus size={20} /> Registrar Resultado
      </motion.button>
    </div>
  )
}
 
export default ResultadoHeader
