
export default function Alert({ message }) {
    return (
        <div className="fixed top-4 right-1/2 translate-x-1/2 z-50">
            <div className="bg-white p-4 rounded-sm shadow-2xl">
                <p className="text-slate-900">{message}</p>
            </div>
        </div>
    )
}