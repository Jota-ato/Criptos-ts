import { useEffect } from "react"
import CriptoSearchForm from "./components/CriptoSearchForm"
import { useCryptoStore } from "./store"
import CryptoPriceDisplay from "./components/CryptoPriceDisplay"

function App() {

    const fetchCryptos = useCryptoStore(state => state.fetchCryptos)

    useEffect(() => {
        fetchCryptos()
    })

    return (
        <>
            <div className="container">
                <h1 className="text-[3.8rem] mt-20 text-white font-black leading-14">
                    Cotizador de <span className="block text-primary text-[4.4rem]">Criptomonedas</span>
                </h1>

                <div className="mt-20 py-24 px-8 bg-white rounded-xl shadow-xl">
                    <CriptoSearchForm />
                    <CryptoPriceDisplay />
                </div>
            </div>
        </>
    )
}

export default App
