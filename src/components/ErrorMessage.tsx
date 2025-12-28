
export default function ErrorMessage({children} : {children: React.ReactNode}) {
    return (
        <p className="text-center text-red-400 font-bold">
            {children}
        </p>
    )
}
