import img4 from "../img/img-4.png";
import img5 from "../img/img-5.png";
import img6 from "../img/img-6.png";
import img7 from "../img/img-7.png";
import img8 from "../img/img-8.png";
import img9 from "../img/img-9.png";
import img10 from "../img/img-10.png";
import { ArrowRight, CloudLightning, Heart } from "lucide-react";
import { useState, useEffect } from "react";

function Flashsale() {
  const [hours, setHours] = useState(8);
  const [minutes, setMinutes] = useState(59);
  const [seconds, setSeconds] = useState(59);

  const arrOfData = [
    {
      id: 1,
      img: img4,
      des: "Essential Long-Sleeve Crewneck Shirt For Men",
      price: 455.21,
      price2: 699.41,
      saleWidth: '90%',
      sale: "9/10"
    },
    {
      id: 2,
      img: img5,
      des: "Essential Men's Long-Sleeve Oxford Shirt",
      price: 179.12,
      price2:399.11,
      saleWidth: '80%',
      sale: "8/10"
    },
    {
      id: 3,
      img: img6,
      des: "UrbanEdge Men's Jeans Collection",
      price: 253.01,
      price2:490.21,
      saleWidth: '70%',
      sale: "7/10"
    },
    {
      id: 4,
      img: img7,
      des: "OptiZoom Camera Shoulder Bag",
      price: 150.02,
      price2:199.01,
      saleWidth: '80%',
      sale: "8/10"
    },
    {
      id: 5,
      img: img8,
      des: "Classic Gent Men's Formal Shoes",
      price: 199.12,
      price2:299.03,
      saleWidth: '60%',
      sale: "6/10"
    },
    {
      id: 6,
      img: img9,
      des: "Best Water Proof Watch With Black Colour",
      price: 699.21,
      price2:759.14,
      saleWidth: '90%',
      sale: "9/10"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(prev => prev - 1);
      } else if (minutes > 0) {
        setMinutes(prev => prev - 1);
        setSeconds(59);
      } else if (hours > 0) {
        setHours(prev => prev - 1);
        setMinutes(59);
        setSeconds(59);
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [hours, minutes, seconds]);

  return (
    <div>
      <div>
        <div className="flex justify-between gap-4  items-center md:px-10 px-6 lg:px-20 pb-10 pt-15">
          <div className="flex items-center gap-2 sm:gap-4 justify-center">
            <div className=" bg-black text-white p-2 rounded-full w-fit"><CloudLightning className="sm:h-4 sm:w-4 h-3 w-3" /></div>
            <h1 className="md:text-xl sm:text-md text-sm font-bold">Flash Sale</h1>
            <div className="flex items-center md:gap-2 gap-1 text-white">
              <div className="text-xs font-bold bg-blue-500 p-1.5 rounded-full">{hours.toString().padStart(2, '0')}</div>
              <p className="text-lg font-bold text-black">:</p>
              <div className="text-xs font-bold bg-blue-500 p-1.5 rounded-full">{minutes.toString().padStart(2, '0')}</div>
              <p className="text-lg font-bold text-black">:</p>
              <div className="text-xs font-bold bg-blue-500 p-1.5 rounded-full">{seconds.toString().padStart(2, '0')}</div>
            </div>
          </div>
          <div className="flex items-center pl-4">
            <ArrowRight />
          </div>
        </div>
      </div>
      <div className="sm:px-10 md:px-20 px-6 overflow-x-auto flex sm:gap-10 gap-4 py-2">

        {
          arrOfData && arrOfData.map((data) => (
            <div className="bg-white sm:w-54 w-40 rounded-xl shadow-md transition-all duration-300 hover:scale-105 shadow-gray-200" key={data.id}>
              <div className="sm:size-54 size-40 relative bg-linear-to-r from-gray-200 to-gray-400 p-4 rounded-t-xl">
                <img src={data.img} alt="img1" className="h-full w-full object-fit" />
                <div className="size-6 rounded-full absolute right-2 top-2 flex justify-center items-center bg-white">
                  <Heart className="h-4 text-gray-600" />
                </div>
              </div>
              <p className="sm:p-3 p-2 text-sm sm:text-md h-20 overflow-hidden  font-semibold">{data.des}</p>
              <div className="flex gap-4 sm:px-3 px-2 sm:pb-4 pb-2 justify-start items-center">
                <h3 className="font-bold ">Rs {data.price}</h3>
                <p className="font-semibold text-md line-through text-gray-600">{data.price2}</p>
              </div>
              <div className="border-t border-gray-400 py-4 sm:px-3 px-2 flex justify-between items-center gap-2 ">
                <div className="sm:w-30 w-20 h-2 rounded-full bg-gray-300">
                  <div style={{ width: data.saleWidth }} className=" h-2 rounded-full bg-gray-900"></div>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold text-xs">{data.sale} Sale</p>
                </div>
              </div>
            </div>
          ))
        }

      </div>
    </div>
  );
}

export default Flashsale;