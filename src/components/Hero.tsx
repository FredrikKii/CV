export default function Hero() {
    return (
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 bg-black"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 dark:text-orange-500">
          Hi, I'm <span className="text-blue-600 dark:text-blue-400">Fredrik</span>
        </h2>
  
        <p className="text-lg md:text-xl max-w-xl text-gray-600 dark:text-gray-300 mb-8">
          A Front-End Developer with a passion for clean UI, smooth UX, and modern web technologies.
        </p>
  
        <a
          href="#projects"
          className="px-6 py-3 bg-orange-500 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition dark:bg-orange-500 dark:hover:bg-orange-600"
        >
          View My Projects
        </a>
      </section>
    );
  }
  