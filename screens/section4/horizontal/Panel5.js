import { useEffect, useRef } from "react"

import ScrollTrigger from "gsap/dist/ScrollTrigger"
import gsap from "gsap/dist/gsap"
import { useTimelineContext } from "../../../providers/TimelineProvider"

const Panel5 = ({ scrollTween }) => {
  gsap.registerPlugin(ScrollTrigger)

  const { setTimelinePoint } = useTimelineContext()
  const itemRef = useRef(null)

  useEffect(() => {
    const anim = gsap.from(itemRef.current, {
      ease: "none",
      scrollTrigger: {
        trigger: itemRef.current,
        start: "35% center",
        end: "+=50%",
        scrub: true,
        containerAnimation: scrollTween,
        onEnter: () => setTimelinePoint(10),
        onLeaveBack: () => setTimelinePoint(9),
      },
    })
    return () => anim.kill()
  }, [itemRef.current])

  return (
    <div className="relative w-screen h-screen" ref={itemRef}>
      <iframe
        width="100%"
        height="100%"
        src="https://www.youtube.com/embed/b_kbMmQOcrQ?rel=0"
        title="YouTube video player"
        frameBorder={0}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

export default Panel5
