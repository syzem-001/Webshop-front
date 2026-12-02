import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { HandelChange, HandelDelete, HandelDeleteAll, total } from "../utils"
import { useNavigate } from "react-router"
import { useState } from "react"
import { Meszidzs } from "../components/Meszidzs"
import { useEffect } from "react"

export function Cart() {
    const { cartItems, refreshCart } = useContext(CartContext)
    const [msg, setMsg] = useState('')
    const [error, setError] = useState('')
    const [totalPrice, setTotalPrice] = useState(null)

    const navigate = useNavigate()
    
    useEffect(() => {
        total().then(setTotalPrice)
        refreshCart()
   

    }, [cartItems])

    const HandelFizetes = async () => {
        try {
            HandelDeleteAll()
            setMsg('Sikeres Fizetés')
        } catch (error) {
            setError(error)
        }
    }
    

    const deleteError = async (id) => {
        try {
            await HandelDelete(id)
            setError('')
            setMsg('Sikeres törlés!!')
        } catch (error) {
            setError(error)
        }      
   
    }

    const chachacha = async (id,mount) => {
        try {
            await HandelChange(id,mount)
            setMsg('Sikeres módosítás')
        } catch (error) {
            setError(error)
        }
    }
    /*const totalpriceasd = () => {
        try {
            let ttl_prc = await total()
            return ttl_prc
        } catch (error) {
            return error
        }

    }*/

    return (
        <div>
            <h1 className="text-center text-2xl text-black font-bold">Kosár</h1>
            <div className="bg-white rounded-md flex flex-col p-4">
                <ul>
                    {cartItems && cartItems.map(obj =>
                        <li className="flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0">
                            <div className="shrink-0">
                                <img className="h-24 w-24 max-w-full rounded-lg object-cover" src={obj.thumbnail} alt="" />
                            </div>
                            <div className="relative flex flex-1 flex-col justify-between">
                                <div className="sm:col-gap-5 sm:grid sm:grid-cols-2">
                                    <div className="pr-8 sm:pr-5">
                                        <p className="text-base font-semibold text-gray-900">{obj.title}</p>
                                        <p className="mx-0 mt-1 mb-0 text-sm text-gray-400">{obj.brand}</p>
                                    </div>

                                    <div className="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
                                        <p className="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">${obj.price * obj.quantity}</p>
                                        <div className="sm:order-1">
                                            <div className="mx-auto flex h-8 items-stretch text-gray-600">
                                                <button className="flex items-center justify-center rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"onClick={() => chachacha(obj.id,-1)}>-</button>
                                                <div className="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase transition">{obj.quantity}</div>
                                                <button className="flex items-center justify-center rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white" onClick={() =>  chachacha(obj.id,1)}>+</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute top-0 right-0 flex sm:bottom-0 sm:top-auto">
                                    <button type="button" className="flex rounded p-2 text-center text-gray-500 transition-all duration-200 ease-in-out focus:shadow hover:text-gray-900" onClick={() => deleteError(obj.id)}>
                                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" className=""></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </li>
                    )}

                </ul>
                <div className="flex justify-between items-center text-black text-2xl p-4">
                    <p className="font-bold ">Total</p>
                    <div>{totalPrice}$</div>
                </div>
                <div className=" flex flex-row justify-between items-center gap-4 ">
                    <button className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800" onClick={() => navigate('/products')}>{'<-'} Vásárlás tovább</button>
                    <button className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800" onClick={HandelFizetes}>Fizetés {'->'} </button>
                </div>
                <div className="p-4">
                    {msg && <Meszidzs {...{msg,setMsg}}/>}
                </div>
               
            </div>
        </div>
    )
}