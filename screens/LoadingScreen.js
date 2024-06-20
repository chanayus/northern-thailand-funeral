import React from "react"
import Loader from "../components/Loader"
import { motion } from "framer-motion"

const LoadingScreen = ({ children }) => {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full bg-black h-full flex top-0 justify-center items-center z-[49]"
    >
      <div className="w-24">
        <Loader />
      </div>
      {children}
    </motion.div>
  )
}

export default LoadingScreen
