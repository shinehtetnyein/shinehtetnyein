import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { toast } from 'react-toastify';
import emailjs from 'emailjs-com';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { MagneticWrapper } from './motion/MotionPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const onSubmit = async (data: ContactFormData) => {
    try {
      await emailjs.send(
        personalInfo.emailJs.serviceId,
        personalInfo.emailJs.templateId,
        {
          to_name: 'Shine',
          from_name: data.name,
          email_id: data.email,
          subject: data.subject,
          message: data.message,
        },
        personalInfo.emailJs.publicKey,
      );

      toast.success("Message sent successfully. I'll get back to you soon.");
      reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please reach out directly via email.');
    }
  };

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'github':
        return <Github size={18} className="text-[#6366F1]" />;
      case 'linkedin':
        return <Linkedin size={18} className="text-[#3B82F6]" />;
      case 'phone':
        return <Phone size={18} className="text-[#A78BFA]" />;
      default:
        return <Mail size={18} className="text-[#6366F1]" />;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#080A12] border-t border-white/[0.06]"
    >
      <div className="container mx-auto px-5">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="contact-reveal text-xs font-mono tracking-wider uppercase text-[#A78BFA]">
            Contact
          </p>
          <h2 className="contact-reveal font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Have an Idea? Let&apos;s Build Something.
          </h2>
          <p className="contact-reveal text-base text-[#94A3B8] leading-relaxed">
            I&apos;m always interested in meaningful projects, new opportunities, and connecting
            with people who enjoy building great digital experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Channels & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="contact-reveal space-y-3">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 rounded-xl bg-[#101426] border border-white/[0.08] hover:border-[#6366F1]/50 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#151B30] border border-white/[0.06] flex items-center justify-center shrink-0">
                      {renderSocialIcon(link.id)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-[#94A3B8]">{link.label}</p>
                      <p className="text-sm font-medium text-[#F8FAFC] truncate">
                        {link.displayValue}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#94A3B8] group-hover:text-[#F8FAFC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </a>
              ))}
            </div>

            <div className="contact-reveal rounded-xl bg-[#101426] border border-white/[0.08] p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#151B30] border border-white/[0.06] flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-[#3B82F6]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#94A3B8]">Location</p>
                <p className="text-sm text-[#F8FAFC] mt-0.5">{personalInfo.location}</p>
                <p className="text-xs text-[#94A3B8] mt-1">{personalInfo.availabilityNote}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 contact-reveal">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl bg-[#151B30] border border-white/[0.09] p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F8FAFC] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    {...register('name')}
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F8FAFC] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    {...register('email')}
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#F8FAFC] mb-2"
                >
                  Subject *
                </label>
                <input
                  {...register('subject')}
                  id="contact-subject"
                  type="text"
                  placeholder="Project inquiry or Frontend role"
                  className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F8FAFC] mb-2"
                >
                  Message *
                </label>
                <textarea
                  {...register('message')}
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about the project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
                )}
              </div>

              <div className="pt-1">
                <MagneticWrapper className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl text-sm font-semibold bg-[#6366F1] hover:bg-[#5558E6] text-[#F8FAFC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  >
                    {isSubmitting ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </MagneticWrapper>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;