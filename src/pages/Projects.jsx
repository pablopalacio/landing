const Projects = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Our Projects</h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Portaf
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-md p-6 rounded-xl">Project 1</div>
        <div className="bg-white shadow-md p-6 rounded-xl">Project 2</div>
        <div className="bg-white shadow-md p-6 rounded-xl">Project 3</div>
      </div>
    </section>
  );
};

export default Projects;