// FIX: Using a namespace import for React to solve JSX intrinsic element type errors.
import * as React from 'react';
import { motion } from 'framer-motion';
import { STATS, TEAM_MEMBERS } from '../constants';
import FaqItem from '../components/FaqItem';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedSection from '../components/AnimatedSection';
import SectionTitle from '../components/SectionTitle';



const FAQS = [
    { q: 'What does the company do?', a: 'Its registered scope spans trading and procurement, agricultural products, import and export, construction, road logistics, energy-related services and property. Specific engagements depend on capability and required approvals.' },
    { q: 'Where is the company registered?', a: 'The registered office is listed as No. 174, Emir’s Palace Road, Kano, Kano State, Nigeria. Please contact the company to confirm current address details.' },
    { q: 'Can the company undertake regulated or large-scale work?', a: 'Each opportunity is assessed against available resources, eligibility requirements and current regulatory approvals. Please share the scope so the company can confirm whether it is able to participate.' },
    { q: 'Are project history and certifications available?', a: 'Please request current supporting documents for the specific engagement. Registration objects do not establish completed projects, active sector licences or company-wide certifications.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)"
  },
};

const AboutPage: React.FC = () => {
  return (
    <AnimatedPage>
      <AnimatedSection>
        <section className="bg-brand-green text-white pt-32 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold">About Solstice Universal Links Ltd</h1>
            <p className="text-xl mt-4 max-w-3xl mx-auto">A Nigerian private company limited by shares, incorporated under the Companies and Allied Matters Act 2020. RC 7093324.</p>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section className="py-20">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-brand-green dark:text-gray-100 mb-4">Who We Are</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The company has a diversified registered commercial mandate spanning general trading, procurement, agriculture, import and export, construction, energy-related services, road logistics and property.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Our registered scope describes the areas in which the company may pursue opportunities; each engagement is assessed against available people, resources, and current regulatory approvals. Company registration alone does not represent completed project history or operating licences.
              </p>
            </div>
            <div>
              <figure>
                <img src="/hibiscus.jpg" alt="Dried red hibiscus calyces" className="aspect-[3/2] w-full rounded-lg object-cover shadow-xl" loading="lazy" />
                <figcaption className="mt-2 text-xs text-gray-500">Photo by P1898, <a className="underline" href="https://commons.wikimedia.org/wiki/File:Dried_herbs_2026-05-24_Philippines_03.jpg">Wikimedia Commons</a>, <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> (cropped).</figcaption>
              </figure>
            </div>
          </div>
        </section>
      </AnimatedSection>
      
      <section className="bg-brand-light dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {STATS.map((stat, index) => (
              <div key={index}>
                  <p className="text-4xl font-bold text-brand-gold">{stat.value}</p>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4 text-center">
          <SectionTitle>Governance</SectionTitle>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {TEAM_MEMBERS.map(member => (
              <motion.div 
                key={member.name} 
                variants={itemVariants}
                className="bg-white rounded-lg p-6 group relative dark:bg-gray-800 dark:border dark:border-gray-700"
                whileHover={{ 
                  y: -5, 
                  scale: 1.02, 
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" 
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="relative">
                    <img className="w-40 h-40 rounded-full mx-auto object-cover mb-4 transition-all duration-300 group-hover:blur-sm" src={member.imageUrl} alt={member.name} />
                    <div className="absolute inset-0 flex justify-center items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/80 p-3 rounded-full text-brand-green hover:text-brand-gold transition-colors dark:bg-gray-700/80">
                            <LinkedInIcon className="w-6 h-6" />
                        </a>
                        <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="bg-white/80 p-3 rounded-full text-brand-green hover:text-brand-gold transition-colors dark:bg-gray-700/80">
                            <TwitterIcon className="w-6 h-6" />
                        </a>
                    </div>
                </div>
                <h3 className="text-xl font-bold text-brand-green dark:text-gray-100">{member.name}</h3>
                <p className="text-gray-500 dark:text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>
      
      <AnimatedSection className="py-20 bg-brand-light dark:bg-gray-800">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle>Frequently Asked Questions</SectionTitle>
          <motion.div 
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {FAQS.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </motion.div>
        </div>
      </AnimatedSection>
    </AnimatedPage>
  );
};

export default AboutPage;
