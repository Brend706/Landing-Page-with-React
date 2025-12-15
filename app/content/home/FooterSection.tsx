export default function FooterSection() {
    return (
        <footer className="bg-blue-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                    
                    <div>
                        <h2 className="text-2xl font-bold mb-3">
                            Mi Tienda
                        </h2>
                        <p className="text-sm text-blue-200">
                            Soluciones rápidas y confiables para tus necesidades.
                        </p>
                    </div>
                    
                    <div>
                        <h3 className="text-lg font-semibold mb-3">
                            Contáctanos
                        </h3>
                        <p className="text-blue-200 text-sm">
                            Email: contacto@mitienda.com
                        </p>
                        <p className="text-blue-200 text-sm">
                            Tel: +503 1234 5678
                        </p>
                    </div>

                </div>

                <div className="border-t border-white mt-10 pt-6 text-center text-sm text-blue-300">
                    © 2025 Mi Tienda. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}
