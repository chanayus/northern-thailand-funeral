import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

import Castle from "./Castle"
import PageTimeline from "./PageTimeline"
import PulseButton from "./PulseButton"
import { useRouter } from "next/router"
import { useBgMusicContext } from "../providers/BgMusicProvider"
import { useTimelineContext } from "../providers/TimelineProvider"

const Hud = () => {
  const [visible, setVisible] = useState(false)
  const [scrollEnd, setScrollEnd] = useState(false)
  const { mute, isMute } = useBgMusicContext()
  const { setIsEnd, showCastle, setShowCastle } = useTimelineContext()
  const router = useRouter()

  useEffect(() => {
    setVisible(false)
    const eventToggle = () => {
      if (window.scrollY >= window.innerHeight - 150) {
        !visible && setVisible(true)
      } else {
        setVisible(false)
      }
    }
    window.addEventListener("scroll", (e) => eventToggle())

    return () => {
      window.removeEventListener("scroll", (e) => eventToggle())
      setIsEnd(false)
    }
  }, [router])

  return (
    <motion.div exit={{ opacity: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 2 } }}>
      <AnimatePresence>{visible && <PageTimeline />}</AnimatePresence>

      <div className={`duration-1000 relative z-40 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div
          onClick={() => scrollEnd && setShowCastle(true)}
          className={`${scrollEnd ? "" : "pointer-events-none"} ${
            showCastle && scrollEnd ? "opacity-0" : "cursor-pointer"
          } fixed  right-6 bottom-8 duration-[1500ms] `}
        >
          <AnimatePresence exitBeforeEnter>
            {scrollEnd && (
              <div className="absolute left-[-35%] top-[-35%]">
                <PulseButton title={"Click"} dark />
              </div>
            )}
          </AnimatePresence>

          <Castle setScrollEnd={setScrollEnd} scrollEnd={scrollEnd} showCastle={showCastle} />
        </div>
      </div>
      <div className={`duration-1000 mix-blend-difference relative z-50 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <button onClick={() => mute()} className="fixed hover:opacity-80 top-[2%] right-[1%] z-50">
          <img src={`/icon/${isMute ? "mute" : "sound"}.svg`} alt="" className="w-[3.5vw] h-[3.5vw] max-w-[3rem]  max-h-[3rem]" />
        </button>
      </div>
    </motion.div>
  )
}

export default Hud
