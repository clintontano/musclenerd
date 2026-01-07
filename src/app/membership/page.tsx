import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Membership & Pricing - MuscleNerd',
  description: 'Choose from our flexible membership options including Basic, Premium, and Elite packages with transparent pricing and exclusive benefits.',
};

export default function MembershipPage() {
  const memberships = [
    {
      name: 'Basic',
      price: '₵180',
      period: '/month',
      description: 'Perfect for getting started with fitness fundamentals',
      features: [
        'Access to gym facilities',
        '2 group classes per week',
        'Basic fitness assessment',
        'Online workout library',
        'Community forum access',
        'Mobile app access'
      ],
      popular: false,
      buttonText: 'Get Started'
    },
    {
      name: 'Premium',
      price: '₵320',
      period: '/month',
      description: 'Comprehensive fitness experience with personal guidance',
      features: [
        'Everything in Basic',
        'Unlimited group classes',
        '1 personal training session/month',
        'Nutrition consultation',
        'Priority class booking',
        'Recovery session/month',
        'Custom workout plans',
        '24/7 support'
      ],
      popular: true,
      buttonText: 'Most Popular'
    },
    {
      name: 'Elite',
      price: '₵550',
      period: '/month',
      description: 'VIP experience with maximum personalization and exclusivity',
      features: [
        'Everything in Premium',
        '4 personal training sessions/month',
        'Monthly nutrition check-ins',
        'VIP recovery services',
        'Exclusive member events',
        'Guest privileges',
        'Dedicated coach',
        'Premium supplements discount'
      ],
      popular: false,
      buttonText: 'Go Elite'
    }
  ];

  const addons = [
    {
      name: 'Personal Training Add-on',
      price: '₵220',
      period: '/session',
      description: 'Additional one-on-one training sessions'
    },
    {
      name: 'Nutrition Coaching',
      price: '₵290',
      period: '/month',
      description: 'Ongoing nutrition guidance and meal planning'
    },
    {
      name: 'Recovery Package',
      price: '₵150',
      period: '/month',
      description: 'Monthly massage and recovery services'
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
              Membership Plans
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Choose the perfect plan for your fitness journey. Transparent pricing,
              flexible options, and exceptional value for every level.
            </p>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {memberships.map((plan, index) => (
              <div
                key={index}
                className={`card-premium overflow-hidden ${
                  plan.popular ? 'border-2 border-blue-500 relative' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 text-sm font-bold rounded-bl-xl shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{plan.name}</h3>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-bold text-blue-600">{plan.price}</span>
                    <span className="text-gray-600 ml-2 text-lg">{plan.period}</span>
                  </div>
                  <p className="text-gray-600 mb-8 leading-relaxed">{plan.description}</p>

                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/booking"
                    className={`w-full py-4 px-6 rounded-xl font-bold text-center block transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                        : 'bg-gray-800 hover:bg-gray-900 text-white shadow-md hover:shadow-lg'
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Enhance Your Membership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Add specialized services to customize your fitness experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addons.map((addon, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg group">
                <h3 className="text-xl font-bold mb-4 text-gray-900">{addon.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-blue-600">{addon.price}</span>
                  <span className="text-gray-600 ml-2 text-lg">{addon.period}</span>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{addon.description}</p>
                <Link
                  href="/booking"
                  className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center group-hover:translate-x-1 transition-transform duration-200"
                >
                  Add to Membership <span className="ml-2">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                Can I change my membership plan?
              </h3>
              <p className="text-gray-600">
                Yes! You can upgrade or downgrade your membership at any time.
                Changes take effect at the start of your next billing cycle.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                Is there a contract or commitment?
              </h3>
              <p className="text-gray-600">
                We offer flexible month-to-month memberships with no long-term contracts.
                Cancel anytime with 30 days notice.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                Can I freeze my membership?
              </h3>
              <p className="text-gray-600">
                Yes, you can freeze your membership for up to 3 months per year
                for medical reasons, travel, or other circumstances.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept all major credit cards, debit cards, and digital payment methods.
                Payments are processed securely through our payment gateway.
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
            Start Your Fitness Journey Today
          </h2>
          <p className="text-xl mb-10 text-blue-100 leading-relaxed">
            Join hundreds of satisfied members who have transformed their lives with MuscleNerd.
            Your first week is on us with any membership plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/booking"
              className="bg-white hover:bg-blue-50 text-blue-600 font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Claim Free Week
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all duration-300"
            >
              Have Questions?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


