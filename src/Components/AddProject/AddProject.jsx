import { useState } from "react";

function AddProject({ onAddNewProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onAddNewProject({ title, description });

    
    setTitle("");
    setDescription("");

    
    setSuccessMessage("Project added successfully");

    setTimeout(() => setSuccessMessage(""), 2000);
  }
  return (
    <div className="border border-gray-800 rounded-xl p-5 mb-5">
      <h2 className="font-bold text-gray-800">Add Project</h2>
      <p className="font-serif text-green-400 mb-5">{successMessage}</p>
      <form onSubmit={handleSubmit}>
        <label className="font-bold text-gray-800">Title</label>
        <br />
        <input
          className="bg-white p-3 w-full border border-gray-800 rounded-xl mt-2 mb-2"
          type="title"
          value={title}
          placeholder="Enter project title"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <label className="font-bold text-gray-800">Description</label>
        <br />
        <textarea
          className="bg-white p-3 w-full border border-gray-800 rounded-xl mt-2 mb-2"
          value={description}
          placeholder="Enter project description"
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <button
          className="bg-gray-800 hover:bg-gray-900 font-bold text-white p-3 rounded 2xl cursor-pointer"
          type="submit"
        >
          Add Project
        </button>
      </form>
    </div>
  );
}
export default AddProject;