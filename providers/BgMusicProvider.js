import React, { createContext, useContext, useState } from "react"
import { useAudio } from "../hooks/useAudio"

const BgMusicContext = createContext()

export const BgMusicContextProvider = ({ children }) => {
  const [playing, play, pause, stop, mute, isMute] = useAudio("/sound/1.mp3")

  return <BgMusicContext.Provider value={{ playing, play, pause, stop, mute, isMute }}>{children}</BgMusicContext.Provider>
}

export const useBgMusicContext = () => {
  const context = useContext(BgMusicContext)
  return context
}
