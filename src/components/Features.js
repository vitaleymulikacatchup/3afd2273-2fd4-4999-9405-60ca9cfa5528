import React from 'react';
import { Zap, Target, Award, TrendingUp, Globe, Lock } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'DeFi Lending',
      description: 'Access DeFi lending protocols with your on-chain credit score and collateral-free borrowing options.'
    },
    {
      icon: Target,
      title: 'DAO Governance',
      description: 'Participate in DAO governance with weighted voting power based on your credit reputation and contribution history.'
    },
    {
      icon: Award,
      title: 'Credit Asset Insurance',
      description: 'Protect your credit assets with comprehensive insurance coverage and risk management solutions.'
    },
    {
      icon: TrendingUp,
      title: 'Targeted Airdrops',
      description: 'Receive targeted airdrops and rewards based on your on-chain activity and credit profile.'
    },
    {
      icon: Globe,
      title: 'Social Reputation',
      description: 'Build your social reputation through verified on-chain interactions and community participation.'
    },
    {
      icon: Lock,
      title: 'Credit Derivatives',
      description: 'Trade credit derivatives and monetize your credit reputation through innovative financial instruments.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            All-in-one Onchain Credit
            <br />
            Solution
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Creditlink offers all-in-one on-chain credit solutions for DeFi Lending, DAO Governance, Credit Asset Insurance, Targeted Airdrops, Social Reputation, and Credit Derivatives.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="feature-card group">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent-blue/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-accent-blue/30 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-accent-blue" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Newsletter Section */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-4">
            Join our newsletter for the latest insights on Web3 Credit, DeFi,
            <br />
            Credit Reputation & Derivatives
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;