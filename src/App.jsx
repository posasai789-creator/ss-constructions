export default function SSConstructionsWebsite() {
  const services = [
    {
      title: 'House Construction',
      desc: 'Building strong and beautiful homes with quality materials.',
      icon: '🏠',
    },
    {
      title: 'Commercial Construction',
      desc: 'Modern and durable commercial buildings for your business.',
      icon: '🏢',
    },
    {
      title: 'Renovation Works',
      desc: 'Upgrade and renovate your space with new life.',
      icon: '🛠️',
    },
    {
      title: 'Interior Works',
      desc: 'Stylish and functional interiors that suit your lifestyle.',
      icon: '🛋️',
    },
    {
      title: 'Painting & Civil Works',
      desc: 'High quality painting and all types of civil works.',
      icon: '🎨',
    },
    {
      title: 'Tiles & Flooring',
      desc: 'Premium tiles and flooring solutions for every space.',
      icon: '🧱',
    },
    {
      title: 'Plumbing & Electrical',
      desc: 'Safe and reliable plumbing and electrical solutions.',
      icon: '🚰',
    },
    {
      title: 'Structural Design',
      desc: 'Expert structural design for strong and safe buildings.',
      icon: '📐',
    },
  ];

  const projects = [
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="font-sans bg-white text-gray-800">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white px-6 py-3 flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="flex gap-6">
          <span>📞 7893993401</span>
          <span>✉️ posasai789@gmail.com</span>
        </div>
        <div className="flex gap-4 mt-2 md:mt-0">
          <span>Facebook</span>
          <span>Instagram</span>
          <span>WhatsApp</span>
        </div>
      </div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md sticky top-0 bg-white z-50">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">SS</h1>
          <p className="text-sm text-gray-500">SS Constructions</p>
        </div>

        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-blue-700 cursor-pointer">Home</li>
          <li className="hover:text-blue-700 cursor-pointer">About</li>
          <li className="hover:text-blue-700 cursor-pointer">Services</li>
          <li className="hover:text-blue-700 cursor-pointer">Projects</li>
          <li className="hover:text-blue-700 cursor-pointer">Contact</li>
        </ul>

        <button className="bg-blue-700 text-white px-5 py-2 rounded-xl hover:bg-blue-800 transition">
          Get a Quote
        </button>
      </nav>

      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center px-6 md:px-16 py-16 bg-gradient-to-r from-blue-950 to-blue-700 text-white">
        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Building Your <span className="text-blue-300">Dreams</span> Into Reality
          </h2>

          <p className="text-lg text-gray-200 mb-8 leading-relaxed">
            We provide complete construction solutions with quality workmanship,
            trusted service, and modern designs. From residential homes to
            commercial projects, SS Constructions delivers reliable and
            professional construction services tailored to your needs.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
              Our Services
            </button>
            <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-blue-900 transition">
              Contact Us
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
            alt="Modern House"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
          alt="Construction Site"
          className="rounded-3xl shadow-lg"
        />

        <div>
          <h3 className="text-4xl font-bold text-blue-900 mb-6">About Us</h3>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            SS Constructions is a trusted construction company committed to
            delivering high-quality construction solutions. With years of
            experience, we take pride in turning our clients’ dreams into
            reality with excellence, transparency, and dedication.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm">
              <h4 className="text-3xl font-bold text-blue-800">10+</h4>
              <p className="text-gray-600">Years Experience</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm">
              <h4 className="text-3xl font-bold text-blue-800">250+</h4>
              <p className="text-gray-600">Projects Completed</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm">
              <h4 className="text-3xl font-bold text-blue-800">150+</h4>
              <p className="text-gray-600">Happy Clients</p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm">
              <h4 className="text-3xl font-bold text-blue-800">100%</h4>
              <p className="text-gray-600">Quality Work</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 px-6 md:px-16 py-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold text-blue-900">Our Services</h3>
          <p className="text-gray-600 mt-4">
            We provide complete construction and interior solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className="text-5xl mb-5">{service.icon}</div>
              <h4 className="text-xl font-bold text-blue-900 mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-blue-900 text-white px-6 md:px-16 py-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold">Why Choose Us?</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 text-center">
          {[
            'Experienced Team',
            'Quality Materials',
            'On-Time Delivery',
            'Affordable Pricing',
            'Customer Satisfaction',
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10"
            >
              <div className="text-4xl mb-4">⭐</div>
              <h4 className="font-semibold text-lg">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-16 py-20 bg-white">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold text-blue-900">
            Our Recent Projects
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {projects.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-3xl shadow-lg">
              <img
                src={img}
                alt="Project"
                className="h-72 w-full object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-100 px-6 md:px-16 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-4xl font-bold text-blue-900 mb-6">
              Contact Us
            </h3>

            <div className="space-y-4 text-lg text-gray-700">
              <p>📞 7893993401</p>
              <p>✉️ posasai789@gmail.com</p>
              <p>📍 Andhra Pradesh, India</p>
            </div>
          </div>

          <form className="bg-white p-8 rounded-3xl shadow-lg space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Your Phone"
              className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button className="w-full bg-blue-800 text-white py-4 rounded-xl font-semibold hover:bg-blue-900 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white px-6 md:px-16 py-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-3xl font-bold mb-3">SS Constructions</h3>
            <p className="text-gray-300 leading-relaxed">
              Building your dreams into reality with trusted construction
              solutions and modern designs.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>About Us</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>📞 7893993401</p>
              <p>✉️ posasai789@gmail.com</p>
              <p>📍 Andhra Pradesh, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-400">
          © 2026 SS Constructions. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
