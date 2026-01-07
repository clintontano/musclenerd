import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Testimonials & Success Stories - MuscleNerd',
  description: 'Read real client testimonials and success stories from our fitness community. See how MuscleNerd has transformed lives through personalized training and wellness.',
};

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      age: 34,
      goal: 'Weight Loss & Fitness',
      quote: 'MuscleNerd completely transformed my relationship with fitness. I lost 30 pounds and gained confidence I never knew I had. The personalized approach made all the difference.',
      results: 'Lost 30 lbs, gained 15% body fat reduction',
      duration: '6 months',
      image: '/1.jpg',
      rating: 5
    },
    {
      name: 'Marcus Johnson',
      age: 42,
      goal: 'Muscle Building',
      quote: 'As a busy professional, I needed a program that fit my schedule. The team at MuscleNerd delivered exactly that, plus incredible results. My energy levels are through the roof!',
      results: 'Gained 12 lbs of muscle, increased bench press by 40%',
      duration: '8 months',
      image: '/2.jpg',
      rating: 5
    },
    {
      name: 'Emily Chen',
      age: 28,
      goal: 'Overall Wellness',
      quote: 'The holistic approach at MuscleNerd isn\'t just about working out—it\'s about complete wellness. Their nutrition coaching and recovery services are game-changers.',
      results: 'Improved mental clarity, better sleep, 20% increase in strength',
      duration: '4 months',
      image: '/3.jpg',
      rating: 5
    },
    {
      name: 'David Rodriguez',
      age: 55,
      goal: 'Health & Mobility',
      quote: 'At 55, I thought my fitness days were behind me. MuscleNerd proved me wrong. Their recovery specialists helped me move better than I have in years.',
      results: 'Eliminated chronic back pain, improved flexibility by 35%',
      duration: '5 months',
      image: '/4.jpg',
      rating: 5
    },
    {
      name: 'Lisa Thompson',
      age: 31,
      goal: 'Post-Pregnancy Fitness',
      quote: 'After having my second child, I struggled to get back in shape. MuscleNerd\'s postpartum program was exactly what I needed—safe, effective, and supportive.',
      results: 'Returned to pre-pregnancy weight, regained core strength',
      duration: '7 months',
      image: '/5.jpg',
      rating: 5
    },
    {
      name: 'James Wilson',
      age: 38,
      goal: 'Athletic Performance',
      quote: 'As a competitive runner, I needed to improve my strength without losing speed. The training program was perfectly balanced and my race times improved dramatically.',
      results: '5K time improved by 2 minutes, increased VO2 max by 12%',
      duration: '6 months',
      image: '/6.jpg',
      rating: 5
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '95%', label: 'Success Rate' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '25+', label: 'Average Weight Loss' }
  ];

  const videoTestimonials = [
    {
      title: 'Sarah\'s 6-Month Transformation',
      thumbnail: '/1.jpg',
      duration: '2:34'
    },
    {
      title: 'Marcus\' Strength Journey',
      thumbnail: '/2.jpg',
      duration: '3:12'
    },
    {
      title: 'Emily\'s Wellness Story',
      thumbnail: '/3.jpg',
      duration: '2:58'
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
              Success Stories
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Real results from real people. Discover how our clients have transformed
              their lives through personalized fitness and wellness coaching.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Watch Their Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See real transformations and hear directly from our clients about their journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videoTestimonials.map((video, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="aspect-video bg-gray-300 rounded-2xl overflow-hidden relative shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center group-hover:bg-blue-700 transition-all duration-300 shadow-lg group-hover:scale-110">
                      <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white text-sm px-3 py-1 rounded-full font-medium">
                    {video.duration}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {video.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Written Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Authentic experiences shared by members of our fitness community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card group hover:scale-105 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4 ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">Age {testimonial.age}</p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                <blockquote className="text-gray-700 mb-4 italic">
                  "{testimonial.quote}"
                </blockquote>

                <div className="border-t pt-4">
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Goal:</strong> {testimonial.goal}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Results:</strong> {testimonial.results}
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Duration:</strong> {testimonial.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Transformation Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real before and after photos from our clients (with permission).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <img
                  src={`/${item}.jpg`}
                  alt={`Transformation ${item}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <p className="text-sm font-medium">Client Transformation</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-6 text-lg">
              Want to be featured? Share your transformation story with us!
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              Share Your Story
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full translate-x-48 -translate-y-48 opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-shadow">
            Ready for Your Transformation?
          </h2>
          <p className="text-xl mb-10 text-blue-100 leading-relaxed">
            Join our community of successful clients and start your journey today.
            Your transformation story could be next!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/booking"
              className="bg-white hover:bg-blue-50 text-blue-600 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Start Your Journey
            </a>
            <a
              href="/contact"
              className="border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}


