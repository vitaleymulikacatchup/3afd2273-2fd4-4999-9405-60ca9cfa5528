import React from 'react';

const Roadmap = () => {
  const roadmapData = [
    {
      quarter: 'Jan, 2025',
      title: 'Foundation & Research',
      items: [
        'Complete feasibility study',
        'Finalize technical architecture',
        'Establish core team',
        'Initial funding round',
        'Partnership agreements',
        'Regulatory compliance framework'
      ]
    },
    {
      quarter: 'July, 2025',
      title: 'Development Phase',
      items: [
        'Smart contract development',
        'AI model training begins',
        'Core infrastructure setup',
        'Security audit preparation',
        'Beta testing framework',
        'Community building'
      ]
    },
    {
      quarter: 'August, 2025',
      title: 'Testing & Integration',
      items: [
        'Testnet deployment',
        'Integration testing',
        'Security audits',
        'Performance optimization',
        'Bug fixes and improvements',
        'Documentation completion'
      ]
    },
    {
      quarter: 'September, 2025',
      title: 'Beta Launch',
      items: [
        'Limited beta release',
        'User feedback collection',
        'System refinements',
        'Scalability testing',
        'Partnership integrations',
        'Marketing campaign launch'
      ]
    },
    {
      quarter: 'Q1 2026',
      title: 'Mainnet Launch',
      items: [
        'Full mainnet deployment',
        'Public launch',
        'Token distribution',
        'Governance implementation',
        'Ecosystem expansion',
        'Global market entry'
      ]
    },
    {
      quarter: 'December, 2025',
      title: 'Platform Expansion',
      items: [
        'Multi-chain support',
        'Advanced AI features',
        'Enterprise solutions',
        'Mobile applications',
        'API marketplace',
        'Strategic partnerships'
      ]
    },
    {
      quarter: 'November, 2025',
      title: 'Ecosystem Growth',
      items: [
        'Developer tools release',
        'Third-party integrations',
        'Community governance',
        'Educational programs',
        'Research publications',
        'Industry collaborations'
      ]
    },
    {
      quarter: 'October, 2025',
      title: 'Global Adoption',
      items: [
        'International expansion',
        'Regulatory approvals',
        'Enterprise partnerships',
        'Institutional adoption',
        'Cross-border solutions',
        'Sustainability initiatives'
      ]
    },
    {
      quarter: 'Q2 2026',
      title: 'Future Innovation',
      items: [
        'Next-gen AI implementation',
        'Quantum-resistant security',
        'Interoperability protocols',
        'Sustainability features',
        'Advanced analytics',
        'Research & development'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Creditlink 2025 Roadmap
          </h2>
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/30 to-transparent"></div>
          
          {roadmapData.map((item, index) => (
            <div key={index} className="roadmap-item">
              {/* Timeline dot */}
              <div className="roadmap-dot"></div>
              
              {/* Quarter */}
              <div className="text-accent-blue font-semibold text-sm mb-2">
                {item.quarter}
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-semibold mb-4 text-white">
                {item.title}
              </h3>
              
              {/* Items */}
              <ul className="space-y-2">
                {item.items.map((listItem, itemIndex) => (
                  <li key={itemIndex} className="text-gray-300 text-sm flex items-start">
                    <span className="w-1.5 h-1.5 bg-accent-blue rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {listItem}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;