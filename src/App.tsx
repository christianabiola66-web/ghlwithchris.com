import { useState } from 'react';
import { AboutAndProblems } from './components/AboutAndProblems';
import { ContactChannelModal } from './components/ContactChannelModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessPricingTestimonialsFAQ } from './components/ProcessPricingTestimonialsFAQ';
import { ScheduleAndContact } from './components/ScheduleAndContact';
import { ServicesAndBenefits } from './components/ServicesAndBenefits';
import { WorkflowsAndStack } from './components/WorkflowsAndStack';

export default function App() {
  const [prefilledScope, setPrefilledScope] = useState('');
  const [channelModalOpen, setChannelModalOpen] = useState(false);
  const [channelContext, setChannelContext] = useState('Free Quote');

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openContactChannelModal = (contextLabel: string) => {
    setChannelContext(contextLabel);
    setChannelModalOpen(true);
  };

  const handleUseContactForm = (contextLabel: string) => {
    setPrefilledScope(contextLabel);
    scrollToElement('contact');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111418]">
      <Header onBookCall={() => scrollToElement('schedule')} />
      <main>
        <Hero onGetQuote={() => openContactChannelModal('Free Quote')} />
        <AboutAndProblems />
        <ServicesAndBenefits
          onSelectService={(service) => openContactChannelModal(service)}
        />
        <PortfolioSection
          onRequestSimilar={(project) =>
            openContactChannelModal(`Similar Build to ${project}`)
          }
        />
        <WorkflowsAndStack />
        <ProcessPricingTestimonialsFAQ
          onSelectPlan={(plan) => openContactChannelModal(plan)}
          onScrollToSchedule={() => scrollToElement('schedule')}
          onScrollToContact={() => openContactChannelModal('Free Quote')}
        />
        <ScheduleAndContact prefilledScope={prefilledScope} />
      </main>
      <Footer />

      <ContactChannelModal
        isOpen={channelModalOpen}
        contextLabel={channelContext}
        onClose={() => setChannelModalOpen(false)}
        onUseContactForm={handleUseContactForm}
      />
    </div>
  );
}
