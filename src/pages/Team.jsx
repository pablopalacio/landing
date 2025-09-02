const Team = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Our Team</h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        team members
      </p>

      <div className="grid md:grid-cols-4 gap-8">
        <div className="bg-white shadow-md p-6 rounded-xl text-center"> 1</div>
        <div className="bg-white shadow-md p-6 rounded-xl text-center"> 2</div>
        <div className="bg-white shadow-md p-6 rounded-xl text-center"> 3</div>
        <div className="bg-white shadow-md p-6 rounded-xl text-center"> 4</div>
      </div>
    </section>
  );
};

export default Team;