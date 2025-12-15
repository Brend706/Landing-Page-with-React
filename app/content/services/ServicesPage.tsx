import services from "../../data/services";
import ServiceCard from "../../layouts/Services";

export default function ServicesPage() {
    return (
        <main className="max-w-6xl mx-auto px-6 py-16 bg-sky-50">
            <h1 className="text-4xl font-bold text-center mb-12">
                Nuestros Servicios
            </h1>

            <section className="space-y-8">
                {services.map((service) => (
                    <ServiceCard
                        key={service.title}
                        title={service.title}
                        description={service.description}
                        image={service.image}
                    />
                ))}
            </section>
        </main>
    );
}
