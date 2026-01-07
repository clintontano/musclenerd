import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - MuscleNerd',
  description: 'Learn about MuscleNerd\'s mission, our expert team, and our commitment to holistic wellness and personalized fitness.',
};

export default function AboutPage() {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Head Trainer & Founder',
      bio: 'Certified personal trainer with 8+ years of experience. Specializes in strength training and functional fitness.',
      certifications: ['NASM-CPT', 'FMS', 'Precision Nutrition'],
      image: '/1.jpg'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Sports Nutritionist',
      bio: 'PhD in Sports Nutrition with expertise in performance optimization and sustainable weight management.',
      certifications: ['RDN', 'CSSD', 'Precision Nutrition'],
      image: '/2.jpg'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Recovery Specialist',
      bio: 'Licensed massage therapist and recovery expert specializing in injury prevention and rehabilitation.',
      certifications: ['LMT', 'CPT', 'Foam Rolling Specialist'],
      image: '/3.jpg'
    },
    {
      name: 'David Park',
      role: 'Group Fitness Instructor',
      bio: 'Dynamic instructor bringing energy and expertise to yoga, HIIT, and dance fitness classes.',
      certifications: ['ACE-CPT', 'Yoga Alliance 200hr', 'Zumba Instructor'],
      image: '/4.jpg'
    }
  ];

  const values = [
    {
      title: 'Personalization',
      description: 'Every program is uniquely tailored to your goals, lifestyle, and preferences.',
      icon: '🎯'
    },
    {
      title: 'Science-Backed',
      description: 'We use evidence-based methods and stay current with the latest research.',
      icon: '🔬'
    },
    {
      title: 'Holistic Approach',
      description: 'We address physical, mental, and lifestyle factors for complete wellness.',
      icon: '🌱'
    },
    {
      title: 'Community',
      description: 'Building a supportive community where everyone can thrive together.',
      icon: '🤝'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              About MuscleNerd
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
              We're more than just a fitness center. We're your partners in achieving
              sustainable health and wellness through personalized guidance and expert support.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded in 2018, MuscleNerd was born from a simple belief: everyone deserves
                  access to personalized fitness guidance that fits their lifestyle. Our founder,
                  Sarah Johnson, experienced firsthand the frustration of generic workout plans
                  and cookie-cutter nutrition advice.
                </p>
                <p>
                  After years of working with clients from all walks of life, Sarah assembled a
                  team of passionate experts who share the same vision: to make fitness accessible,
                  enjoyable, and sustainable for everyone.
                </p>
                <p>
                  Today, we've helped over 500 clients achieve their goals, from weight loss and
                  muscle gain to improved mobility and overall wellness. Our holistic approach
                  combines cutting-edge training methods with nutritional science and recovery
                  techniques.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">6</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">95%</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">15+</div>
                  <div className="text-gray-600">Certifications</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and shape how we serve our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our diverse team of certified professionals brings expertise in training,
              nutrition, recovery, and wellness to help you achieve your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-square bg-gray-200 flex items-center justify-center">
                  <div className="text-6xl text-gray-400">👤</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{member.name}</h3>
                  <p className="text-red-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 mb-4 text-sm">{member.bio}</p>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Certifications:</p>
                    <div className="flex flex-wrap gap-1">
                      {member.certifications.map((cert, certIndex) => (
                        <span
                          key={certIndex}
                          className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Our Mission
          </h2>
          <p className="text-xl lg:text-2xl mb-8 text-red-100">
            To empower individuals to achieve sustainable health and wellness through
            personalized fitness guidance, evidence-based nutrition, and comprehensive
            recovery support, fostering a community where everyone can thrive.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 inline-block">
            <p className="text-lg italic">
              "Fitness isn't about being better than someone else.<br />
              It's about being better than you used to be."
            </p>
            <p className="text-sm mt-2 opacity-80">- Our Philosophy</p>
          </div>
        </div>
      </section>
    </div>
  );
}


