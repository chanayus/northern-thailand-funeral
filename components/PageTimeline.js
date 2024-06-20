import { TimelineContext } from "../pages/_app"
import TimelinePoint from "./TimelinePoint"
import { motion } from "framer-motion"
import { useContext } from "react"
import { useRouter } from "next/router"

const PageTimeline = () => {
  const router = useRouter()
  const { timelinePoint } = useContext(TimelineContext)

  const tlHeaderStyle = "text-center lg:text-xl text-xs absolute top-[45%] left-1/2 translate-x-[-50%] translate-y-[-50%] z-10"
  return (
    <motion.div
      exit={{ opacity: 0, x: -25 }}
      initial={{ opacity: 0, x: -25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full h-full pointer-events-none flex items-center px-4 z-50`}
    >
      <div>
        <img src="/images/timeline.svg" alt="" width="100" className="w-[6vw] drop-shadow max-w-[93px] mx-auto relative left-[-1px]" />
        <div className="flex justify-center ml-[0.5px]">
          <div>
            <div className="lg:h-full h-[95%] overflow-hidden">
              <div className="w-[0.025rem] top-[-1px] h-3 bg-white drop-shadow mx-auto"></div>
              <TimelinePoint active={timelinePoint >= 1} />
              <TimelinePoint active={timelinePoint >= 2} />
              <div className="w-[0.025rem] top-[-1px] h-full bg-white drop-shadow mx-auto"></div>
            </div>
            <div className="relative">
              <TimelinePoint header={true} active={true} />
              <div className={`${tlHeaderStyle} text-black`}>๑</div>
            </div>
          </div>

          <div>
            <div className="lg:h-full h-[95%] overflow-hidden">
              <div className="w-[0.025rem] top-[-1px] h-3 bg-white drop-shadow mx-auto"></div>
              <TimelinePoint active={timelinePoint >= 3} />
              <TimelinePoint active={timelinePoint >= 4} />
              <TimelinePoint active={timelinePoint >= 5} />
              <div className="w-[0.025rem] top-[-1px] h-full bg-white drop-shadow mx-auto"></div>
            </div>
            <div className="relative">
              <TimelinePoint header={true} active={timelinePoint >= 3 || router.pathname === "/section3"} />
              <div className={`${tlHeaderStyle} ${(timelinePoint >= 3 || router.pathname === "/section3") && "text-black"}`}>๒</div>
            </div>
          </div>

          <div>
            <div className="lg:h-full h-[95%]  overflow-hidden">
              <div className="w-[0.025rem] top-[-1px] h-3 bg-white drop-shadow mx-auto"></div>
              <TimelinePoint active={timelinePoint >= 6} />
              <TimelinePoint active={timelinePoint >= 7} />
              <TimelinePoint active={timelinePoint >= 8} />
              <TimelinePoint active={timelinePoint >= 9} />
              <TimelinePoint active={timelinePoint >= 10} />
              <TimelinePoint active={timelinePoint >= 11} />
              <TimelinePoint active={timelinePoint >= 12} />
              <TimelinePoint active={timelinePoint >= 13} />
              <div className="w-[0.025rem] top-[-1px] h-full bg-white drop-shadow mx-auto"></div>
            </div>
            <div className="relative">
              <TimelinePoint header={true} active={timelinePoint >= 6 || router.pathname === "/section4"} />
              <div className={`${tlHeaderStyle} ${(timelinePoint >= 6 || router.pathname === "/section4") && "text-black"}`}>๓</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default PageTimeline
