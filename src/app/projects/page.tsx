import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Projects = () => {
  // Dummy data for 6 projects
  const projects = [
    { id: 1, title: "Project One", image: "/p1.jpg", link: "#" },
    { id: 2, title: "Project Two", image: "/p2.jpg", link: "#" },
    { id: 3, title: "Project Three", image: "/p3.jpg", link: "#" },
    { id: 4, title: "Project Four", image: "/p4.jpg", link: "#" },
    { id: 5, title: "Project Five", image: "/p5.jpg", link: "#" },
    { id: 6, title: "Project Six", image: "/p6.jpg", link: "#" },
  ];

  return (
    <>
      <Header />
      <main className="p-10 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <a
                  href={project.link}
                  target="_blank"
                  className="inline-block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Projects;
