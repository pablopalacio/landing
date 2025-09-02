const Services = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Email</h3>
          <p className="text-gray-600">
            business.
          </p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Tool</h3>
          <p className="text-gray-600">
            s
          </p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Analytics Tool</h3>
          <p className="text-gray-600">
            Monitor
          </p>
        </div>
      </div>
    </section>
  );
};
export default Services