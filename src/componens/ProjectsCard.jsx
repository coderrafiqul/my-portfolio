function ProjectsCard({ image, title, description, tech }) {
  return (
    <div className="bg-dark-300 rounded-2xl overflow-hidden hover:translate-y-2 transition duration-300 cursor-pointer">
      <img className="w-full h-60 object-cover" src={image} alt={title} />
      <div className="p-6">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-400 text-sm mb-3">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tech.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-dark-400 rounded-full text-sm text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          <a
            className="flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300"
            href="#"
          >
            View Demo
          </a>

          <a
            className="flex-1 text-center px-4 py-2 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300"
            href="#"
          >
            Code
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectsCard;
