import { useEffect, useRef } from "react"

import { motion } from "framer-motion"
import styled from "styled-components"
import { useRouter } from "next/router"
import { useScreenHeightContext } from "../providers/ScreenHeightProvider"

const Castle = ({ setScrollEnd, scrollEnd, showCastle }) => {
  const router = useRouter()
  const iconRef = useRef()
  const { screenHeight } = useScreenHeightContext()

  const setting = {
    "/section2": { minHeight: 0, ratio: 1.75 },
    "/section3": { minHeight: 33.33, ratio: 1 },
    "/section4": { minHeight: 66.66, ratio: 1 },
  }

  const animVariant = {
    visible: {},
    animate: {
      y: [0, -15, 0],
      opacity: [1, 0.5, 1],
      filter: ["invert(0)", "invert(75%)"],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "reverse",
        filter: {
          duration: 1,
        },
      },
    },
  }
  useEffect(() => {
    const scrollHeight = screenHeight || document.documentElement.scrollHeight

    const wheelHandle = (e) => {
      const currentScrollPercent = (window.scrollY / scrollHeight) * 100

      const { minHeight, ratio } = setting[router.pathname]

      const height = Math.floor(minHeight + (33 / 100) * (currentScrollPercent / ratio))

      iconRef.current.style.height = `${Math.min(height, 33 + minHeight)}%`

      const bottom = Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50

      if (router.pathname === "/section4" && bottom) {
        setScrollEnd(true)
        iconRef.current.style.height = "100%"
      } else {
        setScrollEnd(false)
      }
    }

    window.addEventListener("scroll", wheelHandle)
    return () => {
      window.removeEventListener("scroll", wheelHandle)
      setScrollEnd(false)
    }
  }, [router, screenHeight])

  // useEffect(() => {
  //   if (!excludePath.includes(router.pathname)) {
  //     iconRef.current.style.maxHeight = `${setting[router.pathname].maxHeight}%`
  //     iconRef.current.style.minHeight = `${setting[router.pathname].minHeight}%`
  //     iconRef.current.style.height = `${setting[router.pathname].minHeight}%`
  //   }
  // }, [router])

  return (
    <div className={`lg:w-[100px] lg:h-[100px] w-[65px] h-[65px] relative drop-shadow-xl`}>
      <Div
        animate={scrollEnd && !showCastle ? "animate" : "visible"}
        transition={"transition"}
        variants={animVariant}
        className={`w-full bg-[url('/icon/castle.svg')] bg-no-repeat absolute bottom-0 bg-bottom lg:bg-[length:100px_100px] bg-[length:70px_70px] `}
        ref={iconRef}
      ></Div>
    </div>
  )
}

const Div = styled(motion.div)`
  -webkit-transition: -webkit-filter 1s linear, height 0.1s linear;
`
export default Castle
