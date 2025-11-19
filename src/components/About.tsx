export default function About() {
    return (
      <section
        id="about"
        className="py-24 px-6 bg-white dark:bg-neutral-950 border-t border-gray-200/60 dark:border-neutral-800"
      >
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-400">
            About Me
          </h2>
  
          <p className="mt-4 text-gray-300 text-lg">
            I’m a Front-End Developer focused on creating clean, modern and
            user-friendly interfaces.  
            I enjoy building smooth UI/UX, learning new tools, and crafting digital
            experiences that feel great to use.
          </p>
        </div>
  
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          <img
            src="https://i.ibb.co/Q7bWVZKW/Screenshot-2025-11-18-at-18-07-56.png"
            alt="Profile"
            className="rounded-xl shadow-lg w-full max-w-xs"
          />
  
          {/* Text */}
          <div className="text-gray-700 dark:text-gray-300 text-lg space-y-4">
            <p>
              I'm a Front-End Developer, and have experience
              working with modern web tools such as React, TypeScript, Svelte,
              Tailwind, and more.
            </p>
  
            <p>
              Outside of tech, I'm passionate about fishing, nature and
              gaming, which helps bring creativity and patience into my
              development work.
            </p>
  
            <p>
              My goal is to continue growing as a developer and build meaningful,
              long-lasting digital products.
            </p>
          </div>
        </div>
      </section>
    );
  }
  