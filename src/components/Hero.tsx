import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import profile from '../assets/pradip.jpg';

export default function Hero() {
  return (
    <div
      className="min-h-screen flex items-center text-white"
      style={{
        background: "radial-gradient(circle, rgba(34, 34, 54, 1) 20%, rgba(17, 17, 29, 1) 80%)",
      }}
    >
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Text */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
              Hi, I'm <span className="text-cyan-400">Pradip Hivare</span>
            </h1>
            <p className="text-lg md:text-xl mb-4 text-gray-300">
              DevOps Engineer | Cloud Enthusiast | Full Stack Developer
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-2xl">
              I build scalable cloud architectures and automate infrastructure workflows using modern CI/CD and observability practices.
            </p>

            <div className="flex space-x-4 justify-center md:justify-start mt-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-cyan-400">
                <Github size={26} />
              </a>
              <a href="http://www.linkedin.com/in/pradip-hivare-48a50719b/" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-cyan-400">
                <Linkedin size={26} />
              </a>
              <a href="mailto:pradiphivare2510@gmail.com" className="text-gray-200 hover:text-cyan-400">
                <Mail size={26} />
              </a>
            </div>

            <div className="mt-8">
              <a href="#contact" className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-500">
                Let's Connect
              </a>
            </div>
          </div>

          {/* Right: Static Profile Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={profile}
              alt="Pradip Hivare"
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover shadow-2xl border-4 border-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
