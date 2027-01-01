'use client';

import React, { useEffect, useState } from 'react';
import { X, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';

// Helper Component for the Animated Dots
const LoadingDots = () => (
  <span className="inline-flex items-center gap-1">
    Sending
    <span className="animate-pulse delay-75">.</span>
    <span className="animate-pulse delay-150">.</span>
    <span className="animate-pulse delay-300">.</span>
  </span>
);

export default function ContactModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // prevent background scroll when open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => (document.body.style.overflow = prev);
  }, [isOpen]);

  // close when Esc is pressed. 
  useEffect(() => {
    if (!isOpen) return;
    function handler(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      return toast.error("Please fill in your email and message.");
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
        setFormData({ name: '', email: '', message: '' }); // Reset form
        onClose(); // Close modal on success
      } else {
        throw new Error('Failed to send');
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-lg shadow-lg z-10 overflow-hidden">
        <div className="flex items-start justify-between p-4 border-b">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Contact Precision</h3>
            <p className="text-sm text-slate-500 mt-1">Reach us by phone or email and we’ll get back to you ASAP.</p>
          </div>

          <button
            aria-label="Close contact"
            onClick={onClose}
            className="p-2 rounded-md text-slate-600 hover:text-slate-800"
          >
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* quick actions */}
          <div className="flex gap-3">
            <a
              href="tel:+15123506858"
              className="flex-1 inline-flex items-center gap-2 justify-center px-3 py-2 rounded-md border border-slate-200 hover:shadow-sm"
            >
              <Phone className="w-4 h-4" /> <span className="text-sm">Call Us</span>
            </a>

            <div className="flex-1 inline-flex items-center gap-2 justify-center px-3 py-2 rounded-md border border-slate-200 bg-slate-50 opacity-50 cursor-default">
              <Mail className="w-4 h-4" /> <span className="text-sm">Email Us</span>
            </div>
          </div>

          {/* compose */}
          <div className="space-y-2">
            <label className="text-xs text-slate-600">Your name</label>
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-red-600"
              placeholder="Full name"
            />

            <label className="text-xs text-slate-600">Email address</label>
            <input
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              type="email"
              required
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-red-600"
              placeholder="you@example.com"
            />

            <label className="text-xs text-slate-600">Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="w-full p-2 border rounded-md h-28 focus:outline-none focus:ring-1 focus:ring-red-600 transition resize-none"
              placeholder="Tell us a bit about your project"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 min-w-[130px] px-4 py-2 rounded bg-red-600 text-white text-sm font-medium hover:bg-red-700 disabled:opacity-50 transition-all"
            >
              {loading ? <LoadingDots /> : (
                <>
                  <Mail className="w-4 h-4" /> Send Email
                </>
              )}
            </button>

            <button type="button" onClick={onClose} className="px-3 py-2 text-sm text-slate-600 hover:text-slate-800">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}