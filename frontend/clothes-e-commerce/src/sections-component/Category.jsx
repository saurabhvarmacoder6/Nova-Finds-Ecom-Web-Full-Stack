import img4 from "../img/img-4.png";
import img5 from "../img/img-5.png";
import img6 from "../img/img-6.png";
import img7 from "../img/img-7.png";
import img8 from "../img/img-8.png";
import img9 from "../img/img-9.png";
import img10 from "../img/img-10.png";


function Category() {
  return (
    <div className="overflow-x-auto bg-white">
      <div className="flex justify-evenly items-center gap-8 p-10 bg-white">
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img4}
              alt="Category 1"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Shirt</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img5}
              alt="Category 2"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Jacket</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img6}
              alt="Category 3"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Pant</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r flex justify-center items-center from-gray-200 to-gray-400 p-4 size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img7}
              alt="Category 4"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Bag</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img8}
              alt="Category 5"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Shoes</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img9}
              alt="Category 6"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Watches</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-gray-200 to-gray-400 p-2 flex justify-center items-center size-14 rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <img
              src={img10}
              alt="Category 7"
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="text-center text-md font-semibold mt-2">Caps</p>
        </div>
      </div>
    </div>
  );
}

export default Category;