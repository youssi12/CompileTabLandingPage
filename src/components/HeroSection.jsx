import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"



export default function HeroSection() {
   return(
    <div className="flex flex-col items-center mt-6 lg:mt-20 ">
       <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">VirtualR build tools
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 bg-clip-text text-transparent">&nbsp;for developers</span> </h1>

        <p className="
        mt-10
        max-w-4xl
        text-neutral-500
        text-center
        text-lg
         ">
            Empower your creativity and bring your VR app ideas to life with our intuitive development tools. Get started today and turn your imagination into immersive reality!
        </p>

        <div className="flex justify-center my-10 items-center">
            <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-4 mx-3 rounded-md ">Start for free</a>
            <a href="#" className="py-3 px-4 mx-3 rounded-md border ">Documentation</a>
        </div>

        <div className="flex mt-10 justify-center    ">
           <video  loop muted autoPlay className="rounded-lg  border border-amber-700 shadow-orange-400 mx-2 my-4  w-1/2">
              <source src={video1} type="video/mp4" />
               Yur browser does not support the video tag.
           </video>
            <video   loop muted autoPlay
            className="rounded-lg  border border-amber-700 shadow-orange-400 mx-2 my-4 
              w-1/2
            ">
                <source src={video2} type="video/mp4" />
               Yur browser does not support the video tag.
            </video>

        </div>
   </div>
   )
}
