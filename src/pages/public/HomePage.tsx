import React from 'react'
import { SEO } from '../../components/ui/SEO'
import { HeroSection } from '../../features/marketing/HeroSection'
import { TrustSection } from '../../features/marketing/TrustSection'
import { WhatWeBuildSection } from '../../features/marketing/WhatWeBuildSection'
import { OptimaxShowcaseSection } from '../../features/marketing/OptimaxShowcaseSection'
import { ProjectsShowcaseSection } from '../../features/marketing/ProjectsShowcaseSection'
import { IndustriesSection } from '../../features/marketing/IndustriesSection'
import { ServicesSection } from '../../features/marketing/ServicesSection'
import { CaseStudiesSection } from "../../features/marketing/CaseStudiesSection";
import { InsightsSection } from "../../features/marketing/InsightsSection";
import { FinalCTASection } from "../../features/marketing/FinalCTASection";

import { SectionDivider } from '../../components/ui/SectionDivider'

export const HomePage: React.FC = () => {
  return (
    <div className="w-full">
      <SEO
        title="Centrifuge Group | Enterprise Technology & Digital Solutions"
        description="Technology that moves business forward. Enterprise software, healthcare platforms, logistics systems, and mission-critical digital solutions."
      />
      <HeroSection />
      <TrustSection />
      <SectionDivider color="#11143C" bgColor="#E9F2FD" variant="chevron" />
      <WhatWeBuildSection />
      <OptimaxShowcaseSection />
      <ProjectsShowcaseSection />
      <IndustriesSection />
      <ServicesSection />
      <SectionDivider color="#11143C" bgColor="#E9F2FD" variant="chevron" />
      <CaseStudiesSection />
      <InsightsSection />
      <FinalCTASection />
    </div>
  );
};
export default HomePage


