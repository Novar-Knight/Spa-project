function ProductCard({ project }) {
  return (
    <div className="p-2">
      <h3 className="font-bold text-gray-800">{project.title}</h3>
      <p className="font-light text-gray-700">- {project.description}</p>
    </div>
  );
}
export default ProductCard;