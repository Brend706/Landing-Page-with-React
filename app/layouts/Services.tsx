
const ServiceCard = ({ title, description, image }: any ) => {

    return (
        <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden">
            {/* Imagen */}
            <div className="md:w-1/3 h-56 md:h-64">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Información */}
            <div className="md:w-2/3 p-6 flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-3">
                        {title}
                    </h3>
                    <p className="text-gray-600">
                        {description}
                    </p>
                </div>

                <button
                    className="mt-4 bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-fit">
                    Contratar
                </button>
            </div>
        </div>
    );
};

export default ServiceCard;
