export default function Footer() {
    return (
      <footer className="bg-gray-50 dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-800 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            © {new Date().getFullYear()} Fredrik Eriksson — Front-End Developer
          </p>
  
          <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">
            Built with React, TypeScript & Tailwind CSS
          </p>
  
          <div className="mt-4 flex justify-center gap-6 text-gray-600 dark:text-gray-400">
            <a href="#projects" className="hover:text-black dark:hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-black dark:hover:text-white transition">Skills</a>
            <a href="#contact" className="hover:text-black dark:hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    );
  }
  