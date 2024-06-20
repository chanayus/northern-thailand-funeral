import React, { createContext, useContext, useState } from "react"
import { useAudio } from "../hooks/useAudio"

const TimelineContext = createContext()

export const TimelineContextProvider = ({ children }) => {
  const [timelinePoint, setTimelinePoint] = useState(0)
  const [isEnd, setIsEnd] = useState(false)
  const [showCastle, setShowCastle] = useState(false)

  return (
    <TimelineContext.Provider value={{ timelinePoint, setTimelinePoint, isEnd, setIsEnd, showCastle, setShowCastle }}>
      {children}
    </TimelineContext.Provider>
  )
}

export const useTimelineContext = () => {
  const context = useContext(TimelineContext)
  return context
}
