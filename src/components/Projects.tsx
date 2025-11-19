type Project = {
    title: string;
    description: string;
    image: string;
    url: string;
  };
  
  const projects: Project[] = [
    {
      title: "Fishing-guide",
      description: "A modern and responsive website built with React and Tailwind.",
      image: "https://i.ibb.co/FbM772r7/Screenshot-2025-11-18-at-16-54-43.png",
      url: "https://billysfiske.se" 
    },
    {
      title: "Sportfishing-association",
      description: "Website built with Wordpress.",
      image: "https://i.ibb.co/HLxcJB6Z/Screenshot-2025-11-18-at-16-56-18.png", // byt ut
      url: "https://www.sfkwestrogothia.se" // byt ut
    }
  ];
  
  export default function Projects() {
    return (
      <section
        id="projects"
        className="py-24 px-6 bg-gray-50 dark:bg-neutral-900"
      >
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-400">
            Featured Projects
          </h2>
          <p className="text-gray-300 mt-2">
            A selection of work I’ve built recently.
          </p>
        </div>
  
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl overflow-hidden shadow-md bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-shadow"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform"
              />
  
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }
  