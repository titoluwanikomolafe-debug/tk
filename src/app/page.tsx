import Navbar from "./component/navbar";
import Hero from "./component/hero";
import TiltCard from "./component/tiltcard";
import TiltCardSection from "./component/tiltcardsection";
import Roadmap from "./component/roadmap";
import PricingTable from "./component/pricingtable";
import Footer from "./component/footer";


export default function Home() {
  return (
    
    <div className="min-h-screen bg-slate-200">
 <Navbar/>
     <Hero/> 
   {/* <TiltCard/> */}
   <TiltCardSection/>
   <Roadmap/>
   <PricingTable/>
   <Footer/>
    </div>
      
      
  );
}
