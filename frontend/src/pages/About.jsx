import React from "react";
import { Target, Heart, HandHeart, History } from "lucide-react";

const About = () => {
  return (
    <div>
      {/* Hero with Church Background Image */}
      <div
        className="text-white py-20 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1438032945732-7e8f022d551e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container-custom text-center relative z-10 px-6 md:px-8">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl">
            Learn more about our faith, mission, and community
          </p>
        </div>
      </div>

      {/* Mission & Vision - Light Blue Background */}
      <section className="py-16 px-6 md:px-8 bg-blue-50">
        <div className="container-custom mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="text-center bg-white rounded-2xl p-8 shadow-md">
              <Target className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To glorify God by making disciples of Jesus Christ who love God,
                love people, and serve the world.
              </p>
            </div>
            <div className="text-center bg-white rounded-2xl p-8 shadow-md">
              <Heart className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600">
                To be a vibrant community of faith that transforms lives through
                the power of God's love and grace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story - Gray Background */}
      <section className="py-16 px-6 md:px-8 bg-gray-100">
        <div className="container-custom mx-auto max-w-7xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-md">
            <div className="flex items-center justify-center mb-8">
              <History className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
            <div className="max-w-3xl mx-auto text-gray-600 space-y-4">
              <p>
                Grace Church was founded in 2010 with a small group of believers
                who had a passion for worship and community. What started as a
                home fellowship has grown into a thriving church family of over
                500 members.
              </p>
              <p>
                Today, we continue to serve our community through various
                ministries, outreach programs, and worship services. We believe
                that everyone has a purpose and we're here to help you discover
                yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe - White Background with subtle border */}
      <section className="py-16 px-6 md:px-8 bg-white">
        <div className="container-custom mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            What We Believe
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <h3 className="text-xl font-bold mb-3 text-blue-700">
                The Bible
              </h3>
              <p className="text-gray-600">
                We believe the Bible is God's inspired Word and is our final
                authority for faith and practice.
              </p>
            </div>
            <div className="bg-gray-50 shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <h3 className="text-xl font-bold mb-3 text-blue-700">
                Salvation
              </h3>
              <p className="text-gray-600">
                We believe salvation is a free gift from God through faith in
                Jesus Christ.
              </p>
            </div>
            <div className="bg-gray-50 shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <h3 className="text-xl font-bold mb-3 text-blue-700">
                The Church
              </h3>
              <p className="text-gray-600">
                We believe the church is the body of Christ called to worship
                and serve.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
