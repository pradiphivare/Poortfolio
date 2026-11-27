import React from 'react';
import comcastImage from '../assets/comcast.png';
import tataElxsiImage from '../assets/tata-elxsi.png';
import nozanzatImage from '../assets/nozanzat.png';

const experiences = [
  { title: 'DevOps & Observability Engineer (On Deputation)', company: 'Comcast (via Tata Elxsi)', location: 'Remote / Pune, India', period: 'June 2024 – Present', companyImage: comcastImage },
  { title: 'Engineer', company: 'Tata Elxsi', location: 'Pune, India', period: 'Dec 2023 – June 2024', companyImage: tataElxsiImage },
  { title: 'Engineer', company: 'NoZanzat', location: 'Pune, India', period: 'Jul 2022 – Sep 2023', companyImage: nozanzatImage },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-700">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center gap-8 bg-white p-6 rounded-lg shadow-lg">
              <img src={exp.companyImage} alt={exp.company} className="w-64 h-40 object-cover rounded-xl shadow-2xl" />
              <div>
                <h3 className="text-2xl font-semibold text-gray-900">{exp.title}</h3>
                <p className="text-blue-500 font-semibold">{exp.company}</p>
                <p className="text-sm text-gray-500">{exp.period}</p>
                <p className="text-sm text-gray-400 italic">{exp.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
