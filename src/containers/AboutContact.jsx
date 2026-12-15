﻿import { Link } from "react-router-dom";

function AboutContact() {
  return (
    <div className="min-h-screen bg-gray-50">

      <section className="bg-blue-600 text-white text-center py-16 px-6">
        <h1 className="text-4xl font-bold mb-4">
          About TechNest
        </h1>

        <p className="text-lg">
          Discover the future of technology with TechNest.
        </p>
      </section>

      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Who We Are
        </h2>

        <p className="text-gray-600 leading-8">
          TechNest is an online electronics store dedicated to
          providing high-quality technology products at competitive
          prices. We aim to make shopping easy, convenient, and
          enjoyable for everyone.
        </p>
      </section>

      <section className="bg-white py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6 text-center">

            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="font-bold text-xl mb-3">
                Email
              </h3>
              <p className="text-gray-600">
                support@technest.com
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="font-bold text-xl mb-3">
                Phone
              </h3>
              <p className="text-gray-600">
                +970 000 000 000
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="font-bold text-xl mb-3">
                Location
              </h3>
              <p className="text-gray-600">
                Palestine
              </p>
            </div>

          </div>
        </div>
      </section>

      <div className="text-center py-8">
        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>

    </div>
  );
}

export default AboutContact;