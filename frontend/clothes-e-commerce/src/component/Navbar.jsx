import { Backpack, User, ShoppingCartIcon, Search, Bell, HomeIcon, Heart } from "lucide-react"
import { Link } from "react-router-dom"

function Navbar() {
    return (
        <div className="sticky top-0 z-50 bg-white">

            <div>
                {/* nav part 1 */}

                <div className="sm:flex  hidden justify-between border-b px-8 border-gray-300">
                    <div className="text-gray-400 flex gap-1 justify-center items-center">
                        <Backpack className="h-3" />
                        <p className="text-sm">novafinds.com</p>
                    </div>
                    <div>
                        <ul className="flex gap-10 p-2 text-gray-700">
                            <li className="hover:text-black"><Link to="/">Home</Link></li>
                            <li className="hover:text-black"><Link to="/wishlist">Wishlist</Link></li>
                            <div className="flex">
                                <li className="border-l-2 px-4 border-gray-300"><Link to="/profile"><User className="h-5" /></Link></li>
                                <li className="border-l-2 px-4 border-gray-300"><Link to="/cart"><ShoppingCartIcon className="h-5" /></Link></li>
                            </div>
                        </ul>
                    </div>
                </div>

                {/* nav part 1.5 */}

                <div className="sm:px-10 px-6 flex sm:hidden justify-between items-center gap-2 py-3 border-b border-gray-300">
                    <div className="flex gap-2 justify-center items-center">
                        <span className="text-3xl">🅝</span>
                        <h1 className="font-semibold text-xl">Nova Finds</h1>
                    </div>
                    <div className="">
                        <Bell className="h-5 cursor-pointer" />
                    </div>
                </div>

                {/* nav part 2 */}

                <div className="sm:px-8 px-6 flex sm:justify-between justify-center items-center gap-10 py-3 shadow-sm shadow-gray-300">
                    <div className="sm:flex hidden gap-2 justify-center items-center">
                        <span className="text-3xl">🅝</span>
                        <h1 className="font-semibold text-xl">Nova Finds</h1>
                    </div>
                    <div className=" w-200 flex justify-center relative items-center">
                        <span className="absolute top-2 left-2 text-gray-400"><Search className="h-5" /></span>
                        <input type="text" placeholder="Serach Products..." className=" w-full px-10 py-1 rounded-xl border-2 border-gray-400 outline-none text-gray-400" ></input>
                    </div>
                    <div className="pr-5 sm:flex hidden">
                        <Bell className="h-5 cursor-pointer" />
                    </div>
                </div>

            </div>
            {/* bottom nav */}

            <div className="flex z-50 bg-white sm:hidden fixed bottom-0 w-full justify-around gap-6 border-t py-2 border-gray-800 items-center">
                <Link className="flex flex-col gap-1 justify-center items-center" to="/"><HomeIcon className="h-5"/><p className="font-semibold">Home</p></Link>
                <Link className="flex flex-col gap-1 justify-center items-center" to="/wishlist"><Heart className="h-5"/><p className="font-semibold">Wishlist</p></Link>
                <Link className="flex flex-col gap-1 justify-center items-center" to="/profile"><User className="h-5"/><p className="font-semibold">Profile</p></Link>
                <Link className="flex flex-col gap-1 justify-center items-center" to="/cart"><ShoppingCartIcon className="h-5"/><p className="font-semibold">Cart</p></Link>
            </div>

        </div>
    )
}

export default Navbar;