import React from 'react'
import { TextScroll } from './ui/text-scroll'

const TextScrollDemo = () => {
  return (
    <TextScroll
      className="font-display text-center text-4xl font-semibold tracking-tighter bg-black text-white dark:text-white md:text-7xl md:leading-[5rem] "
      text="Human Mode  "
      default_velocity={5}
    />
  )
}

export default TextScrollDemo