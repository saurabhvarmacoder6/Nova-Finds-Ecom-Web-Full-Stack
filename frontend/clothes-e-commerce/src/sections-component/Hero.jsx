import img1 from "../img/img-1.png";
import img2 from "../img/img-2.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f7] ">

      {/* Background Shapes */}

      <div className="absolute -top-40 -left-32 w-125 h-125 rotate-45 bg-white opacity-80"></div>
       

      <div className="absolute -bottom-62.5 -right-37.5 w-137.5 h-137.5 rotate-45 bg-white opacity-80"></div>

      {/* Container */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16">

        {/* Heading */}

        <div className="text-center">

          <p className="uppercase tracking-[5px] text-gray-500 text-xs md:text-sm">
            Premium Fashion Collection
          </p>

          <h1
            className="
            mt-5
            font-bold
            text-gray-900
            leading-tight

            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            "
          >
            Elevate Your Everyday{" "}
            <span className="font-light">
              Style
            </span>
          </h1>

        </div>

        {/* Laptop */}

        <div
          className="
          relative
          flex
          justify-center
          items-center

          mt-10
          md:mt-16
          "
        >

          {/* Front Laptop */}

          <img
            src={img2}
            alt=""
            className="
            relative
            z-20

            w-62.5
            sm:w-85
            md:w-117.5
            lg:w-155

            drop-shadow-[0_30px_40px_rgba(0,0,0,.25)]
            "
          />

          {/* Left Feature */}

          <div
            className="
            hidden
            lg:block

            absolute

            left-0
            top-24
            "
          >

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full border-2 border-violet-500 flex items-center justify-center">

                ⚡

              </div>

              <div>

                <h3 className="font-semibold text-gray-800">
                  Premium Quality
                </h3>

                <p className="text-gray-500 text-sm">
                  Soft & Durable Fabric
                </p>

              </div>

            </div>

          </div>

          {/* Right Feature */}

          <div
            className="
            hidden
            lg:block

            absolute

            right-0
            bottom-12
            "
          >

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full border-2 border-violet-500 flex items-center justify-center">

                🥼

              </div>

              <div>

                <h3 className="font-semibold text-gray-800">
                  Latest Fashion Trends
                </h3>

                <p className="text-gray-500 text-sm">
                  Designed For Everyday Comfort
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Mobile Features */}

        <div className="grid md:grid-cols-2 grid-col-1 gap-6 mt-10 lg:hidden">

          <div className="bg-white rounded-2xl p-5 shadow-lg">

            <h3 className="font-semibold">
              ⚡  Premium Quality
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Soft & Durable Fabric
            </p>

          </div>

          <div className="bg-white rounded-2xl p-5 shadow-lg">

            <h3 className="font-semibold">
              🥼 Latest Fashion Trends
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Designed For Everyday Comfort
            </p>

          </div>

        </div>

        {/* Description */}

        <div className="text-center md:flex hidden mt-12">

          <p
            className="
            text-gray-600

            max-w-2xl
            mx-auto

            text-base
            md:text-lg
            "
          >
            Discover premium clothing crafted for comfort, confidence, and modern everyday style. Shop the latest collection made to fit every occasion.
          </p>

        </div>
        <div
          className="
mt-10

flex
flex-col
sm:flex-row

justify-center

gap-5
"
        >

          <button
            className="
group

rounded-full

bg-black

px-8

py-4

font-semibold

text-white

transition-all

duration-300

hover:scale-105

hover:shadow-[0_15px_40px_rgba(0,0,0,.25)]
"
          >

            Shop Now

            <span className="ml-2 duration-300 group-hover:ml-4">
              →
            </span>

          </button>

          <button
            className="
rounded-full

border

border-gray-300

bg-white

px-8

py-4

font-semibold

transition

hover:bg-gray-100
"
          >

            Explore Collection

          </button>

        </div>
      </div>

    </section>
  );
};

export default Hero;