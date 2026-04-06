"use client"
import { useState } from "react"
import CareersHero from "../../components/careers/CareersHero"
import CareersIntro from "../../components/careers/CareersIntro"
import DiversityStatement from "../../components/careers/DiversityStatement"
import JobListing from "../../components/careers/JobListing"
import ServiceCatalog from "../../components/careers/ServiceCatalog"
import BenefitsSection from "../../components/careers/BenefitsSection"

export default function CareersPage() {
  const [showBenefits, setShowBenefits] = useState(false)

  const handleShowBenefits = () => {
    setShowBenefits(true)
  }

  return (
    <>
      <CareersHero />
      <CareersIntro onShowBenefits={handleShowBenefits} />
      {showBenefits && <BenefitsSection />}
      <DiversityStatement />
      <JobListing />
      <ServiceCatalog />
    </>
  )
}
