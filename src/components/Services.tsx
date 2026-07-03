export default function Services() {
  const services = [
    {
      title: "Website Development",
      description: "Professional and responsive websites for businesses.",
    },
    {
      title: "Management Systems",
      description: "Custom management systems for schools, companies and organizations.",
    },
    {
      title: "Mobile Applications",
      description: "Modern Android and iOS applications.",
    },
  ];

  return (
    <section
      id="services"
      className="py-20 px-8 bg-gray-100 text-center"
    >
      <h2 className="text-4xl font-bold mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-4">
              {service.title}
            </h3>

            <p className="text-gray-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}