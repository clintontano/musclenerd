import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog & Resources - MuscleNerd',
  description: 'Explore our fitness blog with articles on training, nutrition, recovery tips, and lifestyle advice. Access video tutorials, podcasts, and downloadable guides.',
};

export default function BlogPage() {
  const articles = [
    {
      title: 'The Ultimate Guide to Building Muscle After 40',
      excerpt: 'Learn how to maintain and build muscle mass as you age with science-backed strategies and practical tips.',
      category: 'Training',
      readTime: '8 min read',
      date: 'Dec 28, 2024',
      image: '/1.jpg',
      featured: true
    },
    {
      title: 'Nutrition Myths That Are Holding You Back',
      excerpt: 'Debunking common nutrition misconceptions and what really works for sustainable fat loss.',
      category: 'Nutrition',
      readTime: '6 min read',
      date: 'Dec 26, 2024',
      image: '/2.jpg',
      featured: false
    },
    {
      title: 'Recovery Techniques Every Athlete Should Know',
      excerpt: 'Essential recovery methods to optimize performance and prevent injury in your training routine.',
      category: 'Recovery',
      readTime: '5 min read',
      date: 'Dec 24, 2024',
      image: '/3.jpg',
      featured: false
    },
    {
      title: 'How to Create a Sustainable Workout Routine',
      excerpt: 'Build habits that last with this comprehensive guide to creating routines you can stick with.',
      category: 'Lifestyle',
      readTime: '7 min read',
      date: 'Dec 22, 2024',
      image: '/4.jpg',
      featured: false
    },
    {
      title: 'The Role of Protein in Muscle Recovery',
      excerpt: 'Understanding how protein timing and quality affect your recovery and muscle growth.',
      category: 'Nutrition',
      readTime: '4 min read',
      date: 'Dec 20, 2024',
      image: '/5.jpg',
      featured: false
    },
    {
      title: 'Mental Health Benefits of Regular Exercise',
      excerpt: 'How physical activity impacts mental wellbeing and strategies to maintain motivation.',
      category: 'Lifestyle',
      readTime: '6 min read',
      date: 'Dec 18, 2024',
      image: '/6.jpg',
      featured: false
    }
  ];

  const categories = [
    { name: 'All', count: 24, active: true },
    { name: 'Training', count: 8, active: false },
    { name: 'Nutrition', count: 6, active: false },
    { name: 'Recovery', count: 5, active: false },
    { name: 'Lifestyle', count: 5, active: false }
  ];

  const resources = [
    {
      title: 'Beginner\'s Workout Guide',
      description: 'Complete 12-week program for fitness newcomers',
      type: 'PDF Guide',
      downloads: '2.3k'
    },
    {
      title: 'Meal Prep Masterclass',
      description: 'Video series on efficient meal preparation',
      type: 'Video Course',
      downloads: '1.8k'
    },
    {
      title: 'Injury Prevention Checklist',
      description: 'Essential exercises and habits to stay injury-free',
      type: 'Checklist',
      downloads: '3.1k'
    },
    {
      title: 'Protein Calculator',
      description: 'Calculate your optimal daily protein intake',
      type: 'Interactive Tool',
      downloads: '4.2k'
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
              Blog & Resources
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Expert insights, practical tips, and downloadable resources to
              support your fitness journey and help you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {articles.find(article => article.featured) && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full overflow-hidden rounded-l-lg">
                    <img
                      src={articles.find(article => article.featured)?.image}
                      alt={articles.find(article => article.featured)?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                      Featured
                    </span>
                    <span className="ml-4 text-gray-500 text-sm">
                      {articles.find(article => article.featured)?.date}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                    {articles.find(article => article.featured)?.title}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {articles.find(article => article.featured)?.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <span>{articles.find(article => article.featured)?.category}</span>
                      <span className="mx-2">•</span>
                      <span>{articles.find(article => article.featured)?.readTime}</span>
                    </div>
                    <Link
                      href="#"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category.active
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.filter(article => !article.featured).map((article, index) => (
              <article key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      article.category === 'Training' ? 'bg-blue-100 text-blue-800' :
                      article.category === 'Nutrition' ? 'bg-green-100 text-green-800' :
                      article.category === 'Recovery' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-sm">{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.date}</span>
                    <Link
                      href="#"
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-primary text-lg px-8 py-3">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Free Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Download our comprehensive guides, checklists, and tools to accelerate your fitness progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{resource.title}</h3>
                <p className="text-gray-600 mb-3 text-sm">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                    {resource.type}
                  </span>
                  <span className="text-xs text-gray-500">{resource.downloads} downloads</span>
                </div>
                <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-sm font-medium transition-colors">
                  Download Free
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}


