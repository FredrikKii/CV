export default function Skills() {
    return (
        <section
  id="skills"
  className="py-12 px-6 bg-gray-50 dark:bg-neutral-900 "
>

      
      
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold dark:text-white">
            Skills & Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            A collection of the tools, technologies and knowledge I’ve built up along the way.
          </p>
        </div>
  
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10 ">
  
          {/* Frameworks */}
          <div>
            <h3 className="text-xl font-semibold mb-4 dark:text-white ">Frameworks</h3>
            <ul className="flex flex-wrap gap-2 ">
              {[
                "React",
                "Svelte",
                "Tailwind CSS",
                "Node.js",
                "Express",
                "Vite",
                "Wordpress",
                
              ].map((skill) => (    
                <li
                  key={skill}
                  className="px-3 py-1 text-sm rounded-full bg-gray-200 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:scale-105 transition-transform duration-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
  
          {/* Languages */}
          <div>
            <h3 className="text-xl font-semibold mb-4 dark:text-white">Languages</h3>
            <ul className="flex flex-wrap gap-2">
              {[
                "TypeScript",
                "JavaScript",
                "HTML",
                "Tailwind CSS",
              ].map((skill) => (
                <li
                  key={skill}
                  className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:scale-105 transition-transform duration-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
  {/* Design Tools */}
<div>
  <h3 className="text-xl font-semibold mb-4 dark:text-white">Design Tools</h3>
  <ul className="flex flex-wrap gap-2">
    {[
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Canva"
    ].map((tool) => (
      <li
        key={tool}
        className="px-3 py-1 text-sm rounded-full bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-200 shadow-sm hover:scale-105 transition-transform duration-300"
      >
        {tool}
      </li>
    ))}
  </ul>
</div>
</div>

          {/* Tools */}
          {/* Bottom row: Tools + Courses */}
<div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-2 gap-12">
  
  {/* Tools */}
  <div>
    <h3 className="text-xl font-semibold mb-4 dark:text-white">Tools</h3>
    <ul className="flex flex-wrap gap-2">
      {[
        "Git & GitHub",
        "Vercel",
        "Render",
        "Figma",
        "VS Code",
        "Cursor",
        "Playwright",
        "Cypress",
        "Argos CI",
        "MongoDB Atlas",
      ].map((tool) => (
        <li
          key={tool}
          className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 hover:scale-105 transition-transform duration-300"
        >
          {tool}
        </li>
      ))}
    </ul>
  </div>

  {/* Courses */}
  <div>
    <h3 className="text-xl font-semibold mb-4 dark:text-white">Courses</h3>
    <ul className="flex flex-col gap-2 text-gray-600 dark:text-gray-300 text-sm">
      <li>Front-End Developer — NBI-Handelsakademin Göteborg</li>
      <li>JavaScript Basics — Udemy</li>
      <li>Svelte for Beginners</li>
      <li>UX/UI Basics</li>
    </ul>
  </div>



        </div>
      </section>
    );
  }
  