import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Import gsap from here (not 'gsap') so plugins register once. Use only where Framer Motion can't.
gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }
