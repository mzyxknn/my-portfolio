"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Award, GraduationCap, Eye, ChevronRight, Trophy } from "lucide-react"
import Image from "next/image"

export default function CredentialsSection() {
  const [activeCategory, setActiveCategory] = useState("UX")
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})

  const certifications = [
    // AI Category
    {
      title: "Google AI Essentials Certificate",
      issuer: "Coursera",
      year: "2024",
      logo: "/logos/coursera-logo.png",
      category: "AI",
      previewUrl: "https://drive.google.com/file/d/1xNp5HExmFYr4G1awVel42jzlKuwdeEbj/view?usp=drive_link",
    },
    // Cybersecurity Category
    {
      title: "Office of the CISO Institute: Cybersecurity Essentials",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "Cybersecurity",
      previewUrl: "https://drive.google.com/file/d/1NUvQ31eXp3kbhpn9e0_ilnICp7wcwd-m/view?usp=drive_link",
    },
    // TESDA Category
    {
      title: "TESDA NC II Computer Systems Servicing Certificate",
      issuer: "TESDA",
      year: "2025",
      logo: "/logos/tesda-logo.png",
      category: "TESDA",
      previewUrl: "https://drive.google.com/file/d/1LAqvhx5c4ZUgLdDLhVvsm9lkQqy6ncw0/view?usp=drive_link",
    },
    // UX Category (sorted A-Z by title)
    {
      title: "Build Wireframes and Low-Fidelity Prototypes",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "UX",
      previewUrl: "https://drive.google.com/file/d/1ulIlNiMqnMEZnvTcIot6a210PSO_KYwa/view?usp=drive_link",
    },
    {
      title: "Conduct UX Research and Test Early Concepts",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "UX",
      previewUrl: "https://drive.google.com/file/d/1DHd6uFawNc28jERN_qTzHPkUJBprdoi5/view?usp=drive_link",
    },
    {
      title: "Create High-Fidelity Designs and Prototypes in Figma",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "UX",
      previewUrl: "https://drive.google.com/file/d/1e4ptxlkPkBuD3leWHZt_x7JPFK2u9RiZ/view?usp=drive_link",
    },
    {
      title: "Foundations of User Experience (UX) Design",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "UX",
      previewUrl: "https://drive.google.com/file/d/13nJJ2_ZsVCOijq-aQRruAWtdTP21b3mR/view?usp=drive_link",
    },
    {
      title: "Start the UX Design Process: Empathize, Define, and Ideate",
      issuer: "Coursera",
      year: "2025",
      logo: "/logos/coursera-logo.png",
      category: "UX",
      previewUrl: "https://drive.google.com/file/d/1XbQWdKsMG6Ht2xMtj8B51RvNEvm6rCVi/view?usp=drive_link",
    },
    // Workshops Category (sorted A-Z by title)
    {
      title: "Bicol IT Students Congress (BITSCON) 2024",
      issuer: "Camarines Norte State College",
      year: "2024",
      logo: "/logos/bitscon.png",
      category: "Workshops",
      previewUrl: "https://drive.google.com/file/d/1myRR1hLj-xquoPFiDzMXESWE-XnZ0PLc/view?usp=drive_link",
    },
    {
      title: "ON CLICK 2.0: Logo Design Workshop Certificate",
      issuer: "ONCLICK",
      year: "2022",
      logo: "/logos/onclick.png",
      category: "Workshops",
      previewUrl: "#",
    },
  ]

  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Camarines Norte State College",
      period: "2021-2025",
      logo: "/logos/cnsc.png",
      gwa: "1.6",
      awards: [{ title: "Best in Thesis", icon: "trophy" }],
    },
    {
      degree: "Science, Technology, Engineering, and Mathematics (STEM)",
      school: "Vinzons Pilot High School",
      period: "2019-2021",
      logo: "/logos/vphs.png",
    },
  ]


  // Group certifications by category
  const certificationsByCategory = certifications.reduce((acc, cert) => {
    if (!acc[cert.category]) {
      acc[cert.category] = []
    }
    acc[cert.category].push(cert)
    return acc
  }, {} as Record<string, typeof certifications>)

  // Get all categories
  const categories = Object.keys(certificationsByCategory)

  // Toggle expanded state for a category
  const toggleExpanded = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  // Get visible certifications for a category (top 3 or all if expanded)
  const getVisibleCertifications = (category: string) => {
    const certs = certificationsByCategory[category] || []
    const isExpanded = expandedCategories[category]
    return isExpanded ? certs : certs.slice(0, 3)
  }

  // Get remaining count for a category
  const getRemainingCount = (category: string) => {
    const certs = certificationsByCategory[category] || []
    return Math.max(0, certs.length - 3)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="bg-white dark:bg-[#111111] rounded-2xl shadow-lg border border-gray-200/50 dark:border-[#333333]/50 h-fit"
    >
      <div className="p-4">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-2 mb-4"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-1.5 bg-purple-100 dark:bg-[#333333]/30 rounded-lg"
          >
            <Award size={18} className="text-purple-600 dark:text-purple-400" />
          </motion.div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Credentials</h2>
        </motion.div>

        {/* Education Section - Now First */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-5"
        >
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-2 mb-3"
          >
            <GraduationCap size={16} className="text-cyan-600 dark:text-cyan-400" />
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Education</h3>
          </motion.div>
          <div className="space-y-2">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-[#333333]/50 rounded-lg border border-gray-200/50 dark:border-[#333333]/30"
              >
                <div className="w-8 h-8 bg-gray-200 dark:bg-[#333333] rounded-md flex items-center justify-center overflow-hidden flex-shrink-0 mt-0.5">
                  <Image
                    src={edu.logo}
                    alt={edu.school}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">{edu.degree}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {edu.school} • {edu.period}
                  </p>
                  {/* GWA and Awards */}
                  {(edu.gwa || edu.awards) && (
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {edu.gwa && (
                        <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md">
                          GWA: {edu.gwa}
                        </span>
                      )}
                      {edu.awards?.map((award, awardIndex) => (
                        <span
                          key={awardIndex}
                          className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/40 dark:to-amber-900/40 text-yellow-700 dark:text-yellow-300 rounded-md border border-yellow-300/50 dark:border-yellow-600/30"
                        >
                          <Trophy size={12} className="text-yellow-500 dark:text-yellow-400" />
                          {award.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section - Now Second */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-5"
        >
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="flex items-center gap-2 mb-3"
          >
            <Award size={16} className="text-cyan-600 dark:text-cyan-400" />
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Certifications</h3>
          </motion.div>

          {/* Category Tabs - Horizontally Scrollable */}
          <div className="mb-3">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`flex-shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    activeCategory === category
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-100 dark:bg-[#333333] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#444444]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Active Category Certifications */}
          <div className="space-y-2">
            <div className="mb-2">
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                {activeCategory} Certifications
              </h4>
            </div>
            
            {getVisibleCertifications(activeCategory).map((cert, index) => (
              <motion.div
                key={`${cert.category}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-[#333333]/50 rounded-lg border border-gray-200/50 dark:border-[#333333]/30"
              >
                <div className="w-8 h-8 bg-gray-200 dark:bg-[#333333] rounded-md flex items-center justify-center overflow-hidden flex-shrink-0">
                  <Image
                    src={cert.logo}
                    alt={cert.issuer}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{cert.title}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
                <button
                  onClick={() => window.open(cert.previewUrl, '_blank')}
                  className="flex items-center gap-1 px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors flex-shrink-0"
                >
                  <Eye size={12} />
                  Preview
                </button>
              </motion.div>
            ))}

            {/* Show More Button */}
            {getRemainingCount(activeCategory) > 0 && (
              <button
                onClick={() => toggleExpanded(activeCategory)}
                className="w-full flex items-center justify-center gap-2 p-2 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                {expandedCategories[activeCategory] ? (
                  <>Show Less</>
                ) : (
                  <>
                    Show {getRemainingCount(activeCategory)} more
                    <ChevronRight size={12} />
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </motion.div>
  )
}