import img2 from "../img/img-2.png";
import {ArrowRight} from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-stone-100 via-zinc-200 to-gray-400">

      {/* Background Blur */}
      <div className="absolute -left-32 top-10 h-60 w-60 rounded-full bg-red-300/20 blur-3xl"></div>
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-black/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto flex items-center gap-1 justify-between px-4 sm:px-8 md:px-10 lg:px-14 py-10 lg:py-16">

        {/* Left */}
        <div className="w-1/2 space-y-3 sm:space-y-4 lg:space-y-6">

          <p className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider">
            <span><ArrowRight className="inline-block h-5" /></span> Big Fashion Sale
          </p>

          <h1 className="font-black leading-tight tracking-tight
            text-2xl
            sm:text-3xl
            md:text-4xl
            lg:text-5xl
            xl:text-6xl">

            <span className="sm:flex hidden">Limited Time Offer!</span>
            Up to 50% Off

          </h1>

          <p className="text-gray-600 max-w-md
            text-xs
            sm:text-sm
            md:text-base
            lg:text-lg">

            Shop now and save
            <span className="sm:flex hidden"> big on best-selling products.
              Discover premium clothing with unbeatable prices.</span>.

          </p>

          <button className="
        bg-black
        text-white
          rounded-full
          text-sm
          sm:text-base
          px-6
          py-3
          md:px-8
          md:py-4
          font-semibold
          transition-all
          duration-300
          hover:scale-105
        hover:bg-zinc-800
 ">

            Shop Now

          </button>

        </div>

        {/* Right */}

        <div className="w-1/2 flex justify-center">

          <img
            src={img2}
            alt="Hero"
            className="
              w-44
              sm:w-60
              md:w-72
              lg:w-105
              xl:w-110
              object-contain
              drop-shadow-2xl
              hover:scale-105
              transition-all
              duration-500
              
            "
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;