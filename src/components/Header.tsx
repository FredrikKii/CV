export default function Header() {
    return (
      <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-gray-200 dark:bg-black/40 dark:border-gray-700">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo / Namn */}
          <h1 className="text-xl font-bold tracking-tight dark:text-white">
            Fredrik Eriksson
          </h1>
  
          {/* Nav länkar */}
          <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-700 dark:text-gray-300">
            <li><a href="#projects" className="hover:text-black dark:hover:text-white transition">Projects</a></li>
            <li><a href="#about" className="hover:text-black dark:hover:text-white transition">About</a></li>
            <li><a href="#skills" className="hover:text-black dark:hover:text-white transition">Skills</a></li>
            <li><a href="#contact" className="hover:text-black dark:hover:text-white transition">Contact</a></li>

          </ul>
  
          {/* Mobile menu (kommer senare) */}
        </nav>
      </header>
    );
  }
  