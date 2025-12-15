export default function ProjectCard({ project }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg p-4">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="text-xl font-bold mt-4">{project.title}</h3>
      <p className="text-gray-600 mt-2">{project.description}</p>
      <div className="flex gap-2 mt-2 flex-wrap">
        {project.tech.map((tech, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
