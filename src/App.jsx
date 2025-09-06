import './App.css'
import NavBar from './components/NavBar'
import HeroSection from './components/HeroSection'
import FeatursSection from './components/FeatursSection'
import WorkFlow from './components/WorkFlow'
import Pricing from "./components/Pricing"
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const App =()=>{
  return(
    <>
      <NavBar></NavBar>
      <div className="max-w-7xl mx-auto pt-20 px-6">
               <HeroSection/>
               <FeatursSection/>
                <WorkFlow></WorkFlow>
                <Pricing/>
                <Testimonials/>
                <Footer/>
      </div>
    </>
  )
}

export default App
