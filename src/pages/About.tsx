import React from 'react';
import { Code2, Server, Cloud, Shield } from 'lucide-react';
import profile from '../assets/pradip.jpg';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="relative mb-12">
              <img
                src={profile}
                alt="Professional headshot"
                className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300 w-full max-w-xs mx-auto md:mx-0"
              />
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-teal-200 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-blue-100 rounded-full"></div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-6"><div className="p-6 bg-white rounded-xl shadow-lg"><Code2 className="w-12 h-12 text-teal-600" /></div><span className="text-lg font-medium text-black">Expertise in Automation and CI/CD</span></div>
              <div className="flex items-center space-x-6"><div className="p-6 bg-white rounded-xl shadow-lg"><Server className="w-12 h-12 text-blue-600" /></div><span className="text-lg font-medium text-black">Advanced Observability Practices</span></div>
              <div className="flex items-center space-x-6"><div className="p-6 bg-white rounded-xl shadow-lg"><Cloud className="w-12 h-12 text-indigo-600" /></div><span className="text-lg font-medium text-black">Cloud Expertise: AWS, Terraform, Kubernetes</span></div>
              <div className="flex items-center space-x-6"><div className="p-6 bg-white rounded-xl shadow-lg"><Shield className="w-12 h-12 text-yellow-600" /></div><span className="text-lg font-medium text-black">Security and Monitoring Integrations</span></div>
            </div>
          </div>

          <div>
            <p className="text-lg text-gray-800 mb-6 leading-relaxed">I’m <span className="font-bold text-black">Pradip Hivare</span>, a DevOps Engineer with a strong focus on cloud infrastructure, automation, and observability.</p>
            <p className="text-lg text-gray-800 mb-6 leading-relaxed">With expertise in observability tools like <span className="font-bold text-black">Victoria Metrics</span> and <span className="font-bold text-black">Grafana Cloud</span>, I build reliable and scalable monitoring solutions.</p>
            <p className="text-lg text-gray-800 mb-6 leading-relaxed">I have hands-on experience with <span className="font-bold text-black">AWS</span>, Lambda, EC2, S3, EBS, and infrastructure automation.</p>
            <p className="text-lg text-gray-800 mb-6 leading-relaxed">Passionate about continuous learning, I stay ahead of the curve with cloud-native technologies and open-source contributions.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
