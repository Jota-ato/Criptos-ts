import { currencies } from "../data"
import { useCryptoStore } from "../store"
import type { Pair } from "../types"
import { useState, type ChangeEvent, type FormEvent } from "react"
import ErrorMessage from "./ErrorMessage"

export default function CriptoSearchForm() {

    const cryptos = useCryptoStore(state => state.cryptoCurrencies)
    const fetchData = useCryptoStore(state => state.fetchData)
    const [pair, setPair] = useState<Pair>({
        currency: '',
        criptoCurrency: ''
    })
    const [error, setError] = useState('')

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setPair({
            ...pair,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (Object.values(pair).includes('')) {
            setError('Todos los campos son obligatorios')
            return
        }
        fetchData(pair)
        setError('')
        
    }

    return (
        <form
            className="flex flex-col gap-8"
            onSubmit={handleSubmit}
        >
            {error && <ErrorMessage>{error}</ErrorMessage>}
            <div className="flex flex-col gap-8">
                <label className="text-black" htmlFor="currency">Moneda:</label>
                <select
                    className="bg-[#ECEBEB] p-4 rounded-xl text-3xl"
                    name="currency"
                    id="currency"
                    value={pair.currency}
                    onChange={handleChange}
                >
                    <option value="" selected disabled>-- Seleccione --</option>
                    {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>{currency.name}</option>
                    ) )}
                </select>
            </div>

            <div className="flex flex-col gap-8">
                <label className="text-black" htmlFor="cripto-currency">Moneda:</label>
                <select 
                    className="bg-[#ECEBEB] p-4 rounded-xl text-3xl" 
                    name="criptoCurrency" 
                    id="criptoCurrency"
                    value={pair.criptoCurrency}
                    onChange={handleChange}
                >
                    <option value="" selected disabled>-- Seleccione --</option>
                    {cryptos.map(crypto => (
                        <option
                            key={crypto.CoinInfo.Id}
                            value={crypto.CoinInfo.Name}
                        >{crypto.CoinInfo.FullName}</option>
                    ))}
                </select>
            </div>

            <input
                className="bg-primary rounded-xl text-black p-4 font-black cursor-pointer uppercase mt-8 hover:bg-[#0CB387] transition-colors duration-300"
                type="submit"
                value="Cotizar"
            />
        </form>
    )
}
