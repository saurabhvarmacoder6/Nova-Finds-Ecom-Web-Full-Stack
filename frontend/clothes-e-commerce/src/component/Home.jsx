import Category from "../sections-component/Category";
import Flashsale from "../sections-component/Flashsale";
import Hero from "../sections-component/Hero";


function Home(){
    return(
        <div className="w-full h-600">
            <Hero/>
            <Category/>
            <Flashsale/>
        </div>
    )
}

export default Home;