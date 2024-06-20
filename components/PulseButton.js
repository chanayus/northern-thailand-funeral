import { motion } from "framer-motion"
import styled from "styled-components"

const PulseButton = ({ title, handle = () => {}, dark = false, icon = "" }) => {
  return (
    <Button
      onClick={() => handle()}
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75 }}
      color={dark ? "white" : "black"}
      background={dark ? "black" : "white"}
      className={`relative ${
        title === "Cut" ? "cursor-[url(/cursor/scissors.png),_pointer] active:cursor-[url(/cursor/cut.png),_pointer]" : "cursor-pointer"
      }`}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ scale: { repeat: Infinity, repeatType: "reverse", duration: 3 } }}
        className={`pulse-effect transition-colors duration-300 text-sm min-w-[55px] w-[3.75vw] min-h-[55px] h-[3.75vw] border  ${
          dark ? "text-black border-black" : "text-white border-white"
        } rounded-full font-[700] relative`}
      ></motion.div>
      {icon !== "" ? (
        <img src="/icon/ear.svg" alt="" className="absolute w-[85%] top-[50%] left-1/2 translate-x-[-50%] translate-y-[-50%]" />
      ) : (
        <h2
          className={`transition-colors duration-300 text-[clamp(12px,2.7vmin,1.1rem)] cinzel-font absolute top-[50%] left-1/2 translate-x-[-50%] translate-y-[-50%] ${
            dark ? "text-black" : ""
          }`}
        >
          {title}
        </h2>
      )}
    </Button>
  )
}

const Button = styled(motion.button)`
  &:hover {
    & h2 {
      color: ${(props) => props.color};
    }
    & .pulse-effect {
      background: ${(props) => props.background};
    }

    & img {
      filter: invert(1);
    }
  }

  & img {
    transition: filter 0.5s;
  }
`

export default PulseButton
