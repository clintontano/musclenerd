import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services - MuscleNerd',
  description: 'Explore our comprehensive fitness services including personal training, nutrition coaching, recovery services, and fun group classes.',
};

export default function ServicesPage() {
  const services = [
    {
      category: 'Personal Training',
      description: 'One-on-one training sessions tailored to your specific goals and fitness level.',
      icon: '💪',
      color: 'from-blue-500 to-blue-600',
      services: [
        {
          name: 'One-on-One Sessions',
          description: 'Private training sessions with your dedicated trainer',
          duration: '60 minutes',
          price: '₵290/session'
        },
        {
          name: 'Small Group Training',
          description: 'Train with 2-4 people for a more social experience',
          duration: '60 minutes',
          price: '₵160/person'
        },
        {
          name: 'Virtual Training',
          description: 'Remote training sessions from anywhere',
          duration: '45 minutes',
          price: '₵220/session'
        }
      ]
    },
    {
      category: 'Diet & Nutrition',
      description: 'Customized meal plans and nutrition guidance to fuel your body optimally.',
      icon: '🥗',
      color: 'from-green-500 to-green-600',
      services: [
        {
          name: 'Nutrition Consultation',
          description: 'Comprehensive assessment and personalized nutrition plan',
          duration: '90 minutes',
          price: '₵440'
        },
        {
          name: 'Meal Planning',
          description: 'Custom meal plans with recipes and shopping lists',
          duration: 'Ongoing support',
          price: '₵220/month'
        },
        {
          name: 'Premium Recipes',
          description: 'Access to our database of healthy, delicious recipes',
          duration: 'Unlimited access',
          price: '₵90/month'
        }
      ]
    },
    {
      category: 'Recovery',
      description: 'Professional recovery services to optimize performance and prevent injury.',
      icon: '🧘',
      color: 'from-purple-500 to-purple-600',
      services: [
        {
          name: 'Physiotherapy',
          description: 'Injury assessment, treatment, and rehabilitation',
          duration: '45 minutes',
          price: '₵330/session'
        },
        {
          name: 'Sports Massage',
          description: 'Deep tissue massage for recovery and relaxation',
          duration: '60 minutes',
          price: '₵370/session'
        },
        {
          name: 'Foam Rolling & Mobility',
          description: 'Self-myofascial release techniques and mobility training',
          duration: '30 minutes',
          price: '₵150/session'
        }
      ]
    },
    {
      category: 'Fun Gyming',
      description: 'Social and enjoyable fitness classes that keep you motivated and engaged.',
      icon: '🎉',
      color: 'from-orange-500 to-orange-600',
      services: [
        {
          name: 'HIIT Classes',
          description: 'High-intensity interval training for maximum calorie burn',
          duration: '45 minutes',
          price: '₵90/class'
        },
        {
          name: 'Dance Fitness',
          description: 'Fun dance-based workouts combining cardio and coordination',
          duration: '60 minutes',
          price: '₵90/class'
        },
        {
          name: 'Yoga & Pilates',
          description: 'Mind-body classes for strength, flexibility, and stress relief',
          duration: '60 minutes',
          price: '₵90/class'
        },
        {
          name: 'Boxing & Martial Arts',
          description: 'Combat sports training for fitness and self-defense',
          duration: '60 minutes',
          price: '₵110/class'
        }
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full translate-x-48 -translate-y-48 opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-8 text-shadow">
              Our Services
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive fitness solutions designed to meet every aspect of your
              wellness journey, from personalized training to group fitness fun.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((serviceCategory, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              {/* Category Header */}
              <div className="text-center mb-12">
                <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${serviceCategory.color} text-white text-4xl mb-4`}>
                  {serviceCategory.icon}
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {serviceCategory.category}
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  {serviceCategory.description}
                </p>
              </div>

              {/* Services Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {serviceCategory.services.map((service, serviceIndex) => (
                  <div key={serviceIndex} className="card group hover:scale-105 transition-all duration-300">
                    <div className={`h-3 bg-gradient-to-r ${serviceCategory.color} rounded-t-2xl`}></div>
                    <div className="p-8">
                      <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                        <span className="bg-gray-100 px-3 py-1 rounded-full">Duration: {service.duration}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-3xl font-bold text-blue-600">{service.price}</span>
                        <Link
                          href="/booking"
                          className="btn-primary text-sm"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              What sets MuscleNerd apart from other fitness providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Certified Experts</h3>
              <p className="text-gray-600 leading-relaxed">
                All our trainers and specialists hold multiple certifications
                and stay current with the latest industry standards.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Personalized Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Every program is customized to your unique goals, schedule,
                and preferences for maximum effectiveness.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Community Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Join a supportive community of like-minded individuals
                who motivate and inspire each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full translate-x-48 -translate-y-48 opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-shadow">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-10 text-blue-100 leading-relaxed">
            Choose the services that best fit your goals and lifestyle.
            Our team is here to guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/booking"
              className="bg-white hover:bg-blue-50 text-blue-600 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book a Consultation
            </Link>
            <Link
              href="/membership"
              className="border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300"
            >
              View Memberships
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


