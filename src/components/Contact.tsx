export default function Contact() {
    return (
      <section
        id="contact"
        className="py-24 bg-black dark:bg-black border-t border-gray-200/60 dark:border-neutral-800"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold dark:text-white">
            Contact
          </h2>
  
          <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
            Want to get in touch? Feel free to reach out — I usually reply the same day.
          </p>
  
          <div className="mt-10 space-y-5 text-lg">
            <p className="dark:text-gray-200">
              📧 <a href="mailto:f.eriksson@mail.com" className="underline hover:text-blue-600 dark:hover:text-blue-400">
                f.eriksson@mail.com
              </a>
            </p>
  
            <p className="dark:text-gray-200">
              📱 <a href="tel:+46723-543207" className="underline hover:text-blue-600 dark:hover:text-blue-400">
                072-3543207
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }
  