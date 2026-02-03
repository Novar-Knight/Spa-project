import { useState } from "react";
import Header from "./Components/Header/Header";
import AddProject from "./Components/AddProject/AddProject";
import ProjectList from "./Components/ProjectList/ProjectList";

const portfolioProjects = [
  {
    title: "EcoWave Solutions Branding",
    description:
      "Complete brand identity including logo, colors, and company profile.",
  },
  {
    title: "ByteCrafters Tech Startup",
    description: "Powering the future, one wave at a time.",
  },
  {
    title: "GreenLeaf Organics",
    description: "Natural products for a healthier life.",
  },
];

function App() {
  const [projects, setProjects] = useState(portfolioProjects);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-50 w-full max-w-xl rounded-xl shadow-lg p-8">
        <Header />
        <AddProject onAddNewProject={addProject} />
        <ProjectList
          projects={filteredProjects}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>
    </div>
  );
}

export default App;
