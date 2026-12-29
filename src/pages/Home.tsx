import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Faq } from '../sections/Faq'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Services } from '../sections/Services'
import { Why } from '../sections/Why'
import { Work } from '../sections/Work'

export const Home = () => (
  <>
    <Hero />
    <Work />
    <Services />
    <Why />
    <Process />
    <About />
    <Faq />
    <Contact />
  </>
)
