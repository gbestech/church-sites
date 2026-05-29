import React from "react";
import HeroSlider from "../components/HeroSlider";
import { Heart, Users, Gift, Cross, Calendar, Mic } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Heart,
      title: "Warm Community",
      description: "Experience genuine fellowship in our church family",
    },
    {
      icon: Cross,
      title: "Biblical Teaching",
      description: "Grow in faith through sound biblical teaching",
    },
    {
      icon: Users,
      title: "Youth Programs",
      description: "Nurturing the next generation with engaging activities",
    },
    {
      icon: Gift,
      title: "Community Outreach",
      description: "Making a difference through local missions",
    },
  ];

  const upcomingEvents = [
    {
      title: "Sunday Worship",
      time: "9:00 AM & 11:00 AM",
      day: "Every Sunday",
    },
    { title: "Bible Study", time: "7:00 PM", day: "Every Wednesday" },
    { title: "Prayer Meeting", time: "7:00 PM", day: "Every Friday" },
  ];

  return (
    <div>
      <HeroSlider />

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-church-navy mb-4">
            Welcome to Catholic Church Abuja
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a community of faith dedicated to loving God, loving people,
            and making disciples. Whether you're new to faith or a longtime
            believer, you're welcome here.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center text-church-navy mb-12">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-church-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-16 bg-church-navy text-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">
            Service Times
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur rounded-lg p-6 text-center hover:bg-white/20 transition"
              >
                <Calendar className="w-12 h-12 text-church-gold mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-church-gold font-semibold">{event.time}</p>
                <p className="text-gray-300">{event.day}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
