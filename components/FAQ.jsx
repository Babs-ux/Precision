'use client';

import React, { useState } from 'react';
import {
  Collapsible,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

const faqData = [
  {
    question: 'What exactly does Precision do?',
    answer:
      'Precision specializes in high-end vehicle integrations, including custom audio systems, advanced security solutions, and bespoke fabrication.',
  },
  {
    question: "I'm new to car upgrades, how do I know what I need?",
    answer:
      'Our experts guide you through a consultation process to understand your goals and recommend the best options for your specific vehicle and budget.',
  },
  {
    question: 'How long does a typical installation take?',
    answer:
      'Timeline varies by project complexity. Simple audio upgrades can take a day, while full custom fabrication projects may take a week or more.',
  },
  {
    question: 'Do you offer warranties or support after installation?',
    answer:
      'Yes, we stand by our craftsmanship. All installations come with a warranty and lifetime technical support for the work we perform.',
  },
];

// Helper Component for the Animated Dots
const LoadingDots = () => (
  <span className="inline-flex items-center gap-0.5">
    Sending
    <span className="animate-pulse">.</span>
    <span className="animate-pulse [animation-delay:150ms]">.</span>
    <span className="animate-pulse [animation-delay:300ms]">.</span>
  </span>
);

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      return toast.error('Please fill in your email and message.');
    }

    setLoading(true);
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Message sent! We'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Full-width seamless background gradient */
    <section
      id="faq"
      className="w-full bg-gradient-to-b from-white via-[#FBFBFA] to-[#F5F4F2] py-20"
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            FAQ
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
            Have more questions? We&apos;re here to help and guide you through
            the best options for your vehicle.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4 mb-14">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <Collapsible
                key={item.question}
                open={isOpen}
                onOpenChange={(open) => setOpenIndex(open ? index : null)}
                className="w-full"
              >
                <CollapsibleTrigger className="flex w-full items-center justify-between p-4 sm:p-5 bg-[#EAD9D6] rounded-xl text-left text-[#BA312B] font-medium transition-colors duration-200 hover:bg-[#E2CDC9] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BA312B]/40">
                  <span className="pr-4">{item.question}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </CollapsibleTrigger>

                {/* Smooth CSS Grid height + opacity transition */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-2 p-5 bg-white/90 backdrop-blur-sm border border-[#EAD9D6]/80 rounded-xl text-slate-600 text-sm shadow-sm leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </Collapsible>
            );
          })}
        </div>

        {/* Contact Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="faq-name"
              className="text-sm text-slate-600 mb-1.5 block font-medium"
            >
              Your name
            </label>
            <input
              id="faq-name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              type="text"
              className="w-full p-4 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#BA312B]/30 focus:border-[#BA312B] transition"
            />
          </div>

          <div>
            <label
              htmlFor="faq-email"
              className="text-sm text-slate-600 mb-1.5 block font-medium"
            >
              Email address
            </label>
            <input
              id="faq-email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              type="email"
              required
              className="w-full p-4 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#BA312B]/30 focus:border-[#BA312B] transition"
            />
          </div>

          <div>
            <label htmlFor="faq-message" className="sr-only">
              Your question
            </label>
            <textarea
              id="faq-message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Ask us what you want to know..."
              rows={5}
              required
              className="w-full p-4 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#BA312B]/30 focus:border-[#BA312B] transition resize-none"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-500">
              We will answer within 48 hours.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto px-10 py-3 bg-[#BA312B] text-white font-semibold rounded-full hover:bg-red-800 transition-colors cursor-pointer disabled:opacity-50 min-w-[140px]"
            >
              {loading ? <LoadingDots /> : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}