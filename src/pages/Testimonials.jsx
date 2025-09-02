const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Testimonials</h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        See what our clients say about us.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white shadow-md p-6 rounded-xl">Tes 1</div>
        <div className="bg-white shadow-md p-6 rounded-xl">Tes 2</div>
      </div>
    </section>
  );
};

export default Testimonials;