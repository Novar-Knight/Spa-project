import { useState } from "react";
import ProductCard from "./ProjectCard/ProjectCard";

function ProjectList({ projects, searchTerm, setSearchTerm }) {
  const [visibleCount, setVisibleCount] = useState(3);

  function loadMore() {
    setVisibleCount((prev) => prev + 3);
  }
  return (
    <div className="border border-gray-800 rounded-xl p-5">
      <div>
        <input
          className="bg-white p-3 w-full border border-gray-800 rounded-xl"
          type="text"
          value={searchTerm}
          placeholder="Search project..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        {projects.slice(0, visibleCount).map((project, index) => (
          <ProductCard key={index} project={project} />
        ))}
      </div>
      {visibleCount < projects.length && (
        <div>
          <button
            className="bg-gray-800 hover:bg-gray-900 font-bold text-white p-3 rounded 2xl cursor-pointer"
            onClick={loadMore}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
export default ProjectList;
