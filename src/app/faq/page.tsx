'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Search, HelpCircle } from 'lucide-react'

const faqCategories = [
  {
    name: 'Getting Started',
    faqs: [
      {
        question: 'How do I create an account?',
        answer: 'Click the "Get Started" button on the homepage. Fill in your email and create a password. You\'ll receive a confirmation email to verify your account. Once verified, you can start learning immediately!'
      },
      {
        question: 'Is LMS Arcade free to use?',
        answer: 'Yes! We offer a free tier that gives you access to basic courses and features. Premium plans are available for advanced features like unlimited courses, priority support, and exclusive badges.'
      },
      {
        question: 'How do I reset my password?',
        answer: 'Click "Sign In" then "Forgot Password". Enter your email address, and we\'ll send you a link to reset your password. The link expires after 24 hours for security.'
      },
    ]
  },
  {
    name: 'Courses & Learning',
    faqs: [
      {
        question: 'How do I find courses?',
        answer: 'Use the search bar (Ctrl+K) to find courses by topic, or browse our course catalog. You can filter by category, difficulty level, and duration. We also provide personalized recommendations based on your learning history.'
      },
      {
        question: 'Can I learn at my own pace?',
        answer: 'Absolutely! All courses are self-paced. You can start, pause, and resume whenever you want. Your progress is automatically saved, so you can pick up right where you left off.'
      },
      {
        question: 'Do I get a certificate after completing a course?',
        answer: 'Yes! Upon completing a course with a passing grade, you receive a digital certificate that you can share on LinkedIn or download as a PDF. You also earn badges and points!'
      },
      {
        question: 'What happens if I fail an assessment?',
        answer: 'No worries! You can retake assessments as many times as needed. We encourage learning from mistakes. Review the material and try again when you\'re ready.'
      },
    ]
  },
  {
    name: 'Badges & Achievements',
    faqs: [
      {
        question: 'How do I earn badges?',
        answer: 'Badges are earned by completing courses, maintaining learning streaks, achieving milestones, and discovering hidden challenges. Each badge has specific requirements shown in the badge details.'
      },
      {
        question: 'What are hidden badges?',
        answer: 'Hidden badges are special achievements that aren\'t listed in the main badge collection. They\'re unlocked through secret actions or combinations. Hint: Try some classic gaming moves! (↑↑↓↓←→←→BA)'
      },
      {
        question: 'Do badges give me any benefits?',
        answer: 'Yes! Badges award points that contribute to your level. Higher levels unlock features like custom themes, profile badges, and early access to new courses. Some badges also grant exclusive perks.'
      },
      {
        question: 'Can I lose badges once earned?',
        answer: 'No, badges are permanent once earned. However, some dynamic badges (like streak badges) show your current streak status which can change.'
      },
    ]
  },
  {
    name: 'Technical Support',
    faqs: [
      {
        question: 'What browsers are supported?',
        answer: 'We support the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using Chrome or Firefox with JavaScript enabled.'
      },
      {
        question: 'Can I use LMS Arcade on mobile?',
        answer: 'Yes! Our platform is fully responsive and works on mobile devices. We\'re also developing native iOS and Android apps for an even better mobile experience.'
      },
      {
        question: 'My progress isn\'t saving. What should I do?',
        answer: 'First, check your internet connection. Try refreshing the page. If the issue persists, clear your browser cache and cookies. Still having trouble? Contact support with your browser and device details.'
      },
      {
        question: 'How do I report a bug?',
        answer: 'We appreciate bug reports! Go to Help > Contact Support and select "Bug Report". Include steps to reproduce the issue, your browser/device info, and screenshots if possible.'
      },
    ]
  },
  {
    name: 'Account & Billing',
    faqs: [
      {
        question: 'How do I upgrade to Premium?',
        answer: 'Go to your account settings and click "Upgrade to Premium". Choose your plan (monthly or annual), enter payment details, and you\'re all set! Annual plans save you 20%.'
      },
      {
        question: 'Can I cancel my subscription?',
        answer: 'Yes, you can cancel anytime from your account settings. You\'ll retain access until the end of your billing period. We\'d love to know why you\'re leaving to help us improve!'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Absolutely. We use industry-standard encryption and never store your full credit card details. All payments are processed through secure, PCI-compliant payment processors.'
      },
    ]
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(
      faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0)

  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
          >
            <HelpCircle className="h-8 w-8 text-primary" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            Find quick answers to common questions about LMS Arcade
          </motion.p>
        </div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Badge
            variant={activeCategory === null ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => setActiveCategory(null)}
          >
            All
          </Badge>
          {faqCategories.map((category) => (
            <Badge
              key={category.name}
              variant={activeCategory === category.name ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </Badge>
          ))}
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-8">
          {(activeCategory
            ? filteredFAQs.filter(c => c.name === activeCategory)
            : filteredFAQs
          ).map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-xl font-semibold mb-4">{category.name}</h2>
              <Accordion type="single" collapsible className="space-y-2">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`${category.name}-${faqIndex}`}
                    className="border rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No FAQs found matching &quot;{searchQuery}&quot;
            </p>
          </div>
        )}

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 p-6 bg-muted rounded-lg"
        >
          <h3 className="font-semibold mb-2">Still have questions?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Can&apos;t find what you&apos;re looking for? We&apos;re here to help!
          </p>
          <a
            href="/help"
            className="text-primary hover:underline text-sm font-medium"
          >
            Contact Support →
          </a>
        </motion.div>
      </div>
    </div>
  )
}
