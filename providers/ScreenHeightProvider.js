import { useRouter } from "next/router"
import React, { createContext, useContext, useState, useEffect } from "react"

const ScreenHeightContext = createContext()

export const ScreenHeightContextProvider = ({ children }) => {
  const [screenHeight, setScreenHeight] = useState(0)
  const router = useRouter()
  useEffect(() => {
    setScreenHeight(document.documentElement.scrollHeight)
  }, [router])

  return <ScreenHeightContext.Provider value={{ screenHeight, setScreenHeight }}>{children}</ScreenHeightContext.Provider>
}

export const useScreenHeightContext = () => {
  const context = useContext(ScreenHeightContext)
  return context
}
