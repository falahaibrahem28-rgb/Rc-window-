export default function RCWindowCleaning() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">RC Window Cleaning</h1>
        <p className="text-lg mb-6">Professional Window Cleaning Services in Edmonton & Area</p>
        <a
          href="tel:7801234567"
          className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-semibold shadow hover:bg-gray-100"
        >
          Call Now: (780) 123-4567
        </a>
      </section>

      {/* About Section */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p className="mb-6">
          At RC Window Cleaning, we bring clarity and shine to your home and business. Our team
          specializes in streak-free residential and commercial window cleaning, including frames,
          sills, screens, and tracks. With reliable service and affordable rates, we’re Edmonton’s
          trusted choice for sparkling windows.
        </p>
      </section>

      {/* Services Section */}
      <section className="bg-white py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Residential Window Cleaning",
            "Commercial Window Cleaning",
            "Screens, Tracks & Sills Cleaning",
            "Post-Construction Window Cleaning",
            "Interior & Exterior Glass Cleaning",
            "Seasonal & Maintenance Services",
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-200 h-40 rounded-2xl"></div>
          <div className="bg-gray-200 h-40 rounded-2xl"></div>
          <div className="bg-gray-200 h-40 rounded-2xl"></div>
        </div>
        <p className="text-center mt-4 text-sm text-gray-500">
          (Replace with photos of your work, van, or team)
        </p>
      </section>

      {/* Contact Section */}
      <section className="bg-blue-50 py-12 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p className="mb-4">Serving Edmonton, Sherwood Park, St. Albert & Surrounding Areas</p>
        <p className="font-semibold">Phone: (780) 123-4567</p>
        <p>Email: info@rcwindowcleaning.ca</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center text-sm">
        © {new Date().getFullYear()} RC Window Cleaning. All rights reserved.
      </footer>
    </div>
  );
}
