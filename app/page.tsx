import React from 'react';

export default function Portfolio() {
  const projects = [
    {
      title: "Business Management Platform",
      url: "https://trypaperboy.com",
      description: "Full-stack business management system built for commercial printing operations. Handles inventory tracking, order processing, customer management, and business analytics.",
      tech: ["Next.js", "Supabase", "Vercel", "Tailwind CSS", "shadcn/ui"],
      highlights: [
        "Real-time order tracking and status updates",
        "Custom inventory management system",
        "Customer database with order history",
        "Responsive design optimized for mobile and desktop"
      ]
    },
    {
      title: "Golden West Web Design",
      url: "https://goldenwestwebdesign.com",
      description: "Modern web design agency site showcasing service offerings and design capabilities. Built with performance and user experience as primary focus.",
      tech: ["Astro", "JavaScript", "Responsive Design"],
      highlights: [
        "Fast-loading static site architecture",
        "Clean, conversion-focused design",
        "Mobile-first responsive layout",
        "SEO optimized structure"
      ]
    },
    {
      title: "New Era General Construction",
      url: "https://newerageneralconstruction.com",
      description: "Professional website for construction business featuring services, portfolio, and contact functionality. Emphasizes credibility and project showcasing.",
      tech: ["Astro", "JavaScript", "Modern CSS"],
      highlights: [
        "Service presentation and capability overview",
        "Contact forms for lead generation",
        "Professional branding implementation",
        "Fast page load times"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Ryan Milne</h1>
          <p className="text-xl text-gray-600 mb-4">Full-Stack Web Developer</p>
          <div className="flex flex-wrap gap-4 text-gray-700">
            <a href="mailto:ryanfmilne@gmail.com" className="hover:text-blue-600 transition-colors">
              ryanfmilne@gmail.com
            </a>
            <span className="text-gray-400">•</span>
            <a href="tel:7145482984" className="hover:text-blue-600 transition-colors">
              714-548-2984
            </a>
            <span className="text-gray-400">•</span>
            <a 
              href="https://github.com/ryanfmilne" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Full-stack web developer with 14+ years of e-commerce and web development experience. 
            I specialize in building scalable e-commerce platforms and modern web applications using 
            both legacy systems (Magento) and cutting-edge technologies (Next.js, React, Astro).
          </p>
          <p className="text-gray-700 leading-relaxed">
            From founding and scaling an 11-year e-commerce business to developing custom Shopify 
            solutions for brands, I bring a unique combination of technical expertise and business 
            understanding. Currently focused on modern JavaScript frameworks and full-stack development.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {["JavaScript", "React", "Next.js", "Astro", "Tailwind CSS", "HTML/CSS"].map(skill => (
                <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Backend & Database</h3>
            <div className="flex flex-wrap gap-2">
              {["PHP", "Supabase", "MySQL", "Database Design"].map(skill => (
                <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">E-commerce & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["Magento 1 & 2", "Shopify", "Figma", "Vercel", "Git"].map(skill => (
                <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Projects</h2>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                <a 
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm font-semibold"
                >
                  View Live Site →
                </a>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Summary */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Experience Highlights</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-gray-900">14+ Years in Web Development</h3>
              <p className="text-gray-700">
                From founding an e-commerce business to building custom platforms for clients, 
                I&apos;ve handled every aspect of web development from design to deployment.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">E-commerce Specialist</h3>
              <p className="text-gray-700">
                Deep experience with Magento and Shopify platforms, including custom theme development, 
                plugin integration, and platform migrations.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Modern Stack Developer</h3>
              <p className="text-gray-700">
                Currently working with Next.js, React, Astro, and modern tooling. Committed to 
                staying current with industry best practices and emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-xl mb-6 text-blue-100">
            Available for full-time web development positions
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="mailto:ryanfmilne@gmail.com"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Email Me
            </a>
            <a 
              href="https://github.com/ryanfmilne"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>© 2025 Ryan Milne. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}