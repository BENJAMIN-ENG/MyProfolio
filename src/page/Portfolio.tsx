// import { useState } from "react";
import { motion } from "framer-motion";
//import { Sun, Moon } from "lucide-react";

export default function Portfolio() {
//   const [darkMode, setDarkMode] = useState(true);

  //const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={"bg-gray-900 text-white min-h-screen" }>
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-md">
        <h1 className="text-2xl font-bold">Benjamin Niyiduhaye</h1>
        {/* <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          {darkMode ? <Sun /> : <Moon />}
        </button> */}
      </header>

      {/* About Me */}
      <section className="p-8 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-lg leading-relaxed">
            Hi, I’m <span className="font-bold">Benjamin Niyiduhaye</span>. I specialize in <span className="font-bold">Software and Networking</span>.
            My expertise spans across <span className="font-bold">Full-stack Development, DevOps, Mobile Apps</span> and <span className="font-bold">AI</span>.
          </p>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Skills</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Java</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Go</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Python</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">JavaScript / TypeScript</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">React</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Node.js</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Spring Boot</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">Docker / AWS / Linux</li>
          <li className="p-4 shadow rounded-xl bg-gray-100 dark:bg-gray-800">SQL / NoSQL</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Projects</h2>

        <div className="space-y-6">
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 rounded-xl shadow bg-gray-100 dark:bg-gray-800">
            <h3 className="text-xl font-bold">E-commerce Platform</h3>
            <p className="mt-2">Users can buy and pay using cash or MoMo. Shop owners can add products.</p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Tech used: Node.js, Express, MongoDB, JavaScript</p>
            <p className="mt-2 text-sm">My role: Developed the full application</p>
            <p className="mt-2 text-sm text-green-500">Result: Improved checkout speed by 40%</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 rounded-xl shadow bg-gray-100 dark:bg-gray-800">
            <h3 className="text-xl font-bold">E-commerce and POS Platform</h3>
            <p className="mt-2">Users can buy and pay using cash, MoMo, or card. Shop owners can add products.</p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Tech used: Go, MongoDB, TypeScript</p>
            <p className="mt-2 text-sm">My role: Contributed and built frontend</p>
            <p className="mt-2 text-sm text-green-500">Result: Increased sales conversion by 25%</p>
          </motion.div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Work Experience</h2>
        <div className="p-6 rounded-xl shadow bg-gray-100 dark:bg-gray-800">
          <h3 className="text-xl font-bold">Software Engineer @ Ejobu</h3>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Full-time</p>
          <p className="mt-2">Worked with Java, Go, Python, JavaScript/TypeScript</p>
        </div>
      </section>

      {/* Education */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Education & Certifications</h2>
        <div className="space-y-4">
          <div className="p-6 rounded-xl shadow bg-gray-100 dark:bg-gray-800">
            <h3 className="font-bold">Diploma in Networking</h3>
            <p className="text-sm">IPRC Kigali - Graduated: 2022</p>
          </div>
          <div className="p-6 rounded-xl shadow bg-gray-100 dark:bg-gray-800">
            <h3 className="font-bold">Undergraduate in Network and Communication System</h3>
            <p className="text-sm">AUCA - Expected Graduation: 2026 (Ongoing)</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">Contact</h2>
        <ul className="space-y-2">
          <li>Email: <a href="mailto:niyi@gmail.com" className="text-blue-500">niyigates123@gmail.com</a></li>
          <li>GitHub: <a href="https://github.com/niyi" className="text-blue-500">github.com/BENJAMIN-ENG</a></li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="p-6 text-center text-sm opacity-70">
        © {new Date().getFullYear()} Benjamin Niyiduhaye. All rights reserved.
      </footer>
    </div>
  );
}
