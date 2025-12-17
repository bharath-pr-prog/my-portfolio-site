import React from 'react';

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      
      {/* --- HERO SECTION (Name + Resume Button) --- */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Bharath Ram R</h1>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#skills" className="hover:text-indigo-600">Skills</a>
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          
          {/* --- DOWNLOAD RESUME BUTTON --- */}
          <a 
            href="/resume.pdf" 
            download="Bharath_Ram_Resume.pdf"
            className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition shadow-md cursor-pointer flex items-center"
          >
            Download Resume
          </a>
        </div>
      </header>

      {/* --- HERO BANNER --- */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto py-20 px-6 text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-4">Frontend Developer</h2>
          <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
            I build clean, responsive, and user-friendly web applications using React and Tailwind CSS.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#projects" className="bg-gray-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-700 transition">
              View My Work
            </a>
            <a href="#contact" className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-lg font-bold hover:border-indigo-600 hover:text-indigo-600 transition">
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* --- About Section --- */}
      <section id="about" className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="border-l-4 border-indigo-500 pl-6">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">About Me</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Hello! I am a passionate developer starting my journey in building modern web applications. 
              I enjoy turning complex problems into simple, beautiful, and intuitive interface designs. 
              Currently, I am focused on mastering <span className="text-indigo-600 font-bold">React.js</span> and <span className="text-indigo-600 font-bold">Tailwind CSS</span> to build responsive dashboards and websites.
            </p>
          </div>
        </div>
      </section>

      {/* --- Skills Section --- */}
      <section id="skills" className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">My Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["React JS", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Git & GitHub", "Responsive Design", "VS Code"].map((skill) => (
              <div key={skill} className="bg-gray-50 p-6 rounded-xl text-center shadow-sm hover:shadow-md hover:bg-indigo-50 transition border border-gray-100">
                <span className="font-bold text-gray-700">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-gray-900">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Project 1: The Dashboard */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group">
              <div className="h-48 bg-indigo-900 flex items-center justify-center group-hover:bg-indigo-800 transition">
                 <span className="text-white text-4xl font-bold opacity-50">Dashboard UI</span>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Analytics Dashboard</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  A comprehensive, responsive admin dashboard built from scratch. Features include a sidebar layout, data visualization charts, and file management UI.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">React</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">Tailwind</span>
                </div>
                <a href="https://github.com/bharath-pr-prog/react-dashboard-task" target="_blank" rel="noreferrer" className="inline-block w-full text-center bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-indigo-600 transition">
                  View Source Code
                </a>
              </div>
            </div>

            {/* Project 2: This Portfolio */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group">
              <div className="h-48 bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition">
                 <span className="text-white text-4xl font-bold opacity-50">Portfolio Site</span>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Personal Portfolio</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  A modern, personal website to showcase my skills and projects. Fully responsive and built with the latest React best practices.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">React</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Vite</span>
                </div>
                <button disabled className="inline-block w-full text-center bg-gray-100 text-gray-400 py-3 rounded-lg font-bold cursor-not-allowed">
                  You are viewing it!
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- Contact Form --- */}
      <section id="contact" className="bg-white py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Get In Touch</h2>
          <p className="text-gray-500 mb-10">Have a project in mind or just want to say hi? Fill out the form below.</p>
          
          <form className="text-left space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
              <input type="text" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input type="email" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="john@example.com" />
            </div>

            {/* FIXED: Added missing div wrapper here */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input type="tel" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="+91 98765 43210" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Post Message</label>
              <textarea className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition h-40" placeholder="Write your message here..."></textarea>
            </div>
            
            <button type="button" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-lg transform hover:-translate-y-1">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p>© 2025 Bharath Ram R. All rights reserved.</p>
      </footer>

    </div>
  );
}