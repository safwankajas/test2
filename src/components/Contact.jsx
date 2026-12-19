import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { emailConfig, profileInfo, siteInfo, socialLinks } from "../constants";

const SOCIAL_STYLES = {
  github: "hover:border-white/40 hover:text-white",
  linkedin: "hover:border-[#38bdf8]/50 hover:text-[#38bdf8]",
  instagram: "hover:border-[#f472b6]/50 hover:text-[#f472b6]",
};

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          from_name: form.name,
          to_name: siteInfo.name,
          from_email: form.email,
          to_email: profileInfo.contactEmail,
          message: form.message,
        },
        emailConfig.publicKey
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Ahh, something went wrong. Please try again.");
        }
      );
  };

  return (
    <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch'>
      {/* Left: Direct Connect Info Glass Card */}
      <motion.div
        variants={fadeIn("right", "tween", 0.1, 0.7)}
        className='lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-8'
      >
        <div>
          <p className={styles.sectionSubText}>{profileInfo.contactSubtitle}</p>
          <h2 className={`${styles.sectionHeadText} mt-2`}>
            {profileInfo.contactTitle}
          </h2>
          <p className='mt-4 text-secondary text-[14.5px] sm:text-[15.5px] leading-relaxed'>
            Have a project in mind, a role to discuss, or just want to say hi?
            Send a message or reach out directly on social.
          </p>

          <div className='mt-8 space-y-4'>
            <a
              href={`mailto:${profileInfo.publicEmail}`}
              className='flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#915eff]/40 transition-colors group'
            >
              <span className='w-10 h-10 rounded-xl bg-[#915eff]/15 text-[#c4b5fd] flex items-center justify-center flex-shrink-0'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
                  <rect x='3' y='5' width='18' height='14' rx='2' />
                  <path d='m3 7 9 6 9-6' />
                </svg>
              </span>
              <div className='min-w-0'>
                <p className='text-[10.5px] uppercase tracking-[0.18em] text-secondary/70'>Email</p>
                <p className='text-white text-sm font-medium truncate group-hover:text-[#c4b5fd] transition-colors'>
                  {profileInfo.publicEmail}
                </p>
              </div>
            </a>

            <div className='flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10'>
              <span className='w-10 h-10 rounded-xl bg-[#00cea8]/15 text-[#00cea8] flex items-center justify-center flex-shrink-0'>
                <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='w-5 h-5'>
                  <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z' />
                  <circle cx='12' cy='10' r='3' />
                </svg>
              </span>
              <div className='min-w-0'>
                <p className='text-[10.5px] uppercase tracking-[0.18em] text-secondary/70'>Location</p>
                <p className='text-white text-sm font-medium'>
                  {profileInfo.location.label}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social buttons + Resume */}
        <div className='flex flex-wrap gap-2.5'>
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target='_blank'
              rel='noopener noreferrer'
              className={`px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 text-secondary text-xs font-semibold transition-all ${
                SOCIAL_STYLES[link.id] || "hover:text-white"
              }`}
            >
              {link.label} ↗
            </a>
          ))}
          <a
            href={siteInfo.resumePath}
            className='px-4 py-2 rounded-full bg-[#915eff]/15 border border-[#915eff]/35 text-[#c4b5fd] hover:bg-[#915eff] hover:text-white text-xs font-semibold transition-all'
          >
            Resume
          </a>
        </div>
      </motion.div>

      {/* Right: Sleek Glass Message Form */}
      <motion.div
        variants={fadeIn("left", "tween", 0.15, 0.7)}
        className='lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9'
      >
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='flex flex-col gap-5 sm:gap-6 h-full justify-between'
        >
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
            <label className='flex flex-col'>
              <span className='text-white/90 text-xs font-semibold uppercase tracking-[0.16em] mb-2.5'>
                Your Name
              </span>
              <input
                type='text'
                name='name'
                autoComplete='name'
                required
                value={form.name}
                onChange={handleChange}
                placeholder='John Doe'
                className='bg-white/[0.05] border border-white/10 focus:border-[#915eff] py-3.5 px-4 placeholder:text-secondary/50 text-white rounded-xl outline-none text-sm transition-colors'
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white/90 text-xs font-semibold uppercase tracking-[0.16em] mb-2.5'>
                Your Email
              </span>
              <input
                type='email'
                name='email'
                autoComplete='email'
                required
                value={form.email}
                onChange={handleChange}
                placeholder='you@example.com'
                className='bg-white/[0.05] border border-white/10 focus:border-[#915eff] py-3.5 px-4 placeholder:text-secondary/50 text-white rounded-xl outline-none text-sm transition-colors'
              />
            </label>
          </div>

          <label className='flex flex-col flex-1'>
            <span className='text-white/90 text-xs font-semibold uppercase tracking-[0.16em] mb-2.5'>
              Your Message
            </span>
            <textarea
              rows={6}
              name='message'
              required
              value={form.message}
              onChange={handleChange}
              placeholder='Tell me about your project or idea...'
              className='bg-white/[0.05] border border-white/10 focus:border-[#915eff] py-3.5 px-4 placeholder:text-secondary/50 text-white rounded-xl outline-none text-sm transition-colors resize-none'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='self-start py-3 px-8 rounded-xl bg-[#915eff] hover:bg-[#7c4dff] disabled:opacity-60 text-white text-sm font-bold shadow-[0_10px_28px_rgba(145,94,255,0.4)] transition-all active:scale-95 cursor-pointer'
          >
            {loading ? "Sending..." : "Send Message →"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
