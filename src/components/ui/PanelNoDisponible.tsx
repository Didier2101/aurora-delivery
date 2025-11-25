
import { FaLaptop } from 'react-icons/fa'

export default function PanelNoDisponible() {
    return (
        <div className="lg:hidden min-h-screen bg-gray-50 flex items-center justify-center p-8">
            <div className="max-w-md text-center">
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaLaptop className="text-white text-2xl" />
                    </div>
                    <h1 className="text-2xl font-extrabold text-foreground mb-4">
                        Panel No Disponible
                    </h1>
                    <p className="text-gray-600 mb-2">
                        El panel de administración está diseñado exclusivamente para pantallas de escritorio.
                    </p>
                    <p className="text-gray-500 text-sm mb-6">
                        Por favor, accede desde una computadora para gestionar tu restaurante.
                    </p>
                    <div className="bg-gray-100 rounded-xl p-4">
                        <p className="text-primary text-sm font-medium">
                            💡 Requiere resolución mínima: 1024px
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
