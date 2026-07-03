const projects = [
  {
    title: "School Management System",
    description: "A complete system for managing schools and students.",
  },
  {
    title: "E-Commerce Website",
    description: "Modern online shopping platform.",
  },
  {
    title: "Company Website",
    description: "Professional business website design.",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-20 px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Portfolio
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}