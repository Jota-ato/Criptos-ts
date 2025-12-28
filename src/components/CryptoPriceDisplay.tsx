import { useMemo } from "react"
import { useCryptoStore } from "../store"
import Spinner from "./Spinner"

export default function CryptoPriceDisplay() {

    const result = useCryptoStore(state => state.result)
    const loading = useCryptoStore(state => state.loading)
    const hasResult = useMemo(() =>{
        return Object.keys(result).length > 0 && !Object.values(result).includes('')
    }, [result])
    console.log(loading)
    
    return (
        <div className="mt-20">
            {loading ? <Spinner/> : hasResult && (
                <>
                    <h2 className="text-center font-bold text-4xl">Cotización</h2>
                    <div className="flex items-center gap-4">
                        <img
                            className="basis-3/5 w-full"
                            src={`https://cryptocompare.com${result.IMAGEURL}`} alt="Cripto image" />
                        <div
                            className="basis-2/5"
                        >
                            <p className="mb-4 ml-4 text-3xl">El precio es de: <span className="font-bold">{result.PRICE}</span></p>
                            <p className="mb-4 ml-4 text-3xl">Precio más alto del día: <span className="font-bold">{result.HIGHDAY}</span></p>
                            <p className="mb-4 ml-4 text-3xl">Precio más bajo del día: <span className="font-bold">{result.LOWDAY}</span></p>
                            <p className="mb-4 ml-4 text-3xl">Variación de las últimas 24hr: <span className="font-bold">{result.CHANGEPCT24HOUR}</span></p>
                            <p className="mb-4 ml-4 text-3xl">Última actualización: <span className="font-bold">{result.LASTUPDATE}</span></p>
                        </div>
                    </div>
                </>
            )}
            
        </div>
    )
}
