import { CheckCircle2 } from "lucide-react"
import { pricingOptions } from "../constants/data"

export default function Pricing() {
  return (
     <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wider">Pricing</h2>
         <div className="flex flex-wrap">

            {pricingOptions.map((item,index)=>(
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2 text-left">
                   <div className="p-10 border border-neutral-700 rounded-xl">
                    <p className="text-4xl  mb-8">{item.title}
                          {item.title === "Pro" &&(<span className="bg-gradient-to-r from-orange-500 to-orange-800 bg-clip-text text-transparent text-xl mb-4 ml-2">(Most popular)</span>)}

                    </p>
                    <p className="mb-8">
                        <span className=" mt-6 mr-2 text-5xl">{item.price}</span>
                        <span className="text-neutral-400 tracking-tight">/Month</span>
                    </p>
                    <ul>
                        {item.features.map((f,index)=>(
                              <li key={index} className="mt-8 flex items-center">
                                <CheckCircle2 className="w-5 h-5 shrink-0"/> 
                                <span className="ml-2">{f}</span>
                              </li>
                        ))}
                    </ul>

                    <a href="#" className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-20 tracking-tight txt-xl hover:bg-orange-900 border border-orange-900 rounded-lg transition duration-200">Subsecribe</a>
                   </div>

                </div>
            ))}
         </div>
     </div>
  )
}
