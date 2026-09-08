import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Code, Briefcase, ExternalLink, Send, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { TiltCard } from './TiltCard';

const AnimatedText = ({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) => {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: delay },
    },
  };
  
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(5px)",
    },
  };
  
  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ display: "inline-block", marginRight: "0.25em", whiteSpace: "pre" }}
          key={index}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{name?: string, email?: string, message?: string}>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    formData.delete('access_key'); // Remove web3forms key if it exists
    const object = Object.fromEntries(formData);
    
    // Custom Validation
    const errors: {name?: string, email?: string, message?: string} = {};
    if (!object.name || (object.name as string).trim() === '') errors.name = 'Your name is required';
    if (!object.email || (object.email as string).trim() === '') {
      errors.email = 'Your email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(object.email as string)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!object.message || (object.message as string).trim() === '') errors.message = 'A message is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');
    setFormErrors({});

    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://formsubmit.co/ajax/akrampasha4786@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: json
      });
      
      const result = await response.json();
      
      if (response.ok && result.success === "true") {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        console.error("FormSubmit Error:", result);
        setErrorMessage(result.message || 'Something went wrong.');
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 8000);
      }
    } catch (error: any) {
      console.error("Network Error:", error);
      setErrorMessage(error.message || 'Network error occurred.');
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-[#F9FAFB] dark:bg-[#0A0A0A] text-gray-900 dark:text-white">

      {/* Background ambient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#F4845F] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#6EB5FF] mix-blend-multiply dark:mix-blend-screen filter blur-[150px] opacity-40 dark:opacity-10 pointer-events-none" style={{ animation: 'pulse 4s infinite alternate-reverse' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.div
             animate={{ textShadow: ["0px 0px 0px rgba(232,130,180,0)", "0px 0px 25px rgba(232,130,180,0.6)", "0px 0px 0px rgba(232,130,180,0)"] }}
             transition={{ duration: 3, repeat: Infinity }}
          >
            <h2 className="font-black tracking-tight text-4xl sm:text-6xl uppercase text-gray-900 dark:text-white mb-6 drop-shadow-2xl">
              Let's Connect
            </h2>
          </motion.div>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, type: "spring" }}
            className="h-1.5 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Contact Info Cards */}
          <div className="flex flex-col gap-6">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-full"
            >
              <TiltCard className="group relative flex items-center p-5 sm:p-6 bg-[#ffffff]/60 dark:bg-[#050505]/80 backdrop-blur-3xl rounded-[2rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-xl hover:border-[#E882B4]/50 hover:shadow-[0_0_50px_rgba(232,130,180,0.3)] transition-all duration-500 w-full cursor-pointer">
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=akrampasha4786@gmail.com&su=Job%20Opportunity&body=Hi%20Akram,%0D%0A%0D%0AI%20hope%20this%20message%20finds%20you%20well.%0D%0A%0D%0AI%20am%20writing%20to%20you%20regarding%20a%20potential%20career%20opportunity%20that%20may%20align%20with%20your%20professional%20background%20and%20experience.%20Your%20expertise%20in%20Java,%20Spring%20Boot,%20React.js,%20Python,%20and%20REST%20API%20development%20appears%20relevant%20to%20the%20requirements%20of%20the%20position%20we%20are%20currently%20hiring%20for.%0D%0A%0D%0AWe%20would%20be%20pleased%20to%20discuss%20the%20opportunity%20with%20you%20and%20provide%20further%20information%20regarding%20the%20role,%20responsibilities,%20and%20organization.%0D%0A%0D%0AIf%20you%20are%20interested%20in%20exploring%20this%20opportunity,%20kindly%20share%20your%20availability%20for%20a%20brief%20discussion.%0D%0A%0D%0AThank%20you%20for%20your%20time%20and%20consideration.%20I%20look%20forward%20to%20hearing%20from%20you.%0D%0A%0D%0ABest%20regards,%0D%0A%5BRecruiter%20Name%5D%0D%0A%5BDesignation%5D%0D%0A%5BCompany%20Name%5D%0D%0A%5BContact%20Information%5D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-50 block w-full h-full cursor-pointer focus:outline-none"
                  aria-label="Send Email via Gmail"
                ></a>
                
                {/* Volumetric Spotlight */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-40 h-40 bg-[radial-gradient(circle,rgba(232,130,180,0.5)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 group-hover:scale-[2.5] transition-all duration-700 ease-out z-0 pointer-events-none mix-blend-screen"></div>
                
                {/* Sonar Rings */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#E882B4] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] z-0"></div>
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#E882B4] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] z-0"></div>
                
                <div className="relative z-10 w-14 h-14 rounded-full bg-white dark:bg-[#111] group-hover:bg-[#E882B4] flex items-center justify-center mr-5 border border-[#E882B4]/30 shadow-[0_0_15px_rgba(232,130,180,0.2)] group-hover:shadow-[0_0_30px_rgba(232,130,180,0.8)] transition-all duration-500 shrink-0">
                  <Mail className="text-[#E882B4] group-hover:text-white dark:group-hover:text-black group-hover:scale-110 transition-all duration-500" size={24} />
                </div>
                <div className="overflow-hidden relative z-10">
                  <p className="text-[11px] text-gray-500 group-hover:text-[#E882B4] font-black uppercase tracking-widest mb-1 transition-colors duration-500 drop-shadow-sm">Email</p>
                  <span className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-500 truncate block">akrampasha4786@gmail.com</span>
                </div>
              </TiltCard>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-full"
            >
              <TiltCard className="group relative flex items-center p-5 sm:p-6 bg-[#ffffff]/60 dark:bg-[#050505]/80 backdrop-blur-3xl rounded-[2rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-xl hover:border-[#6BBF7A]/50 hover:shadow-[0_0_50px_rgba(107,191,122,0.3)] transition-all duration-500 w-full cursor-pointer">
                <a 
                  href="tel:+917411120632"
                  className="absolute inset-0 z-50 block w-full h-full cursor-pointer focus:outline-none"
                  aria-label="Call Phone"
                ></a>
                
                {/* Volumetric Spotlight */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-40 h-40 bg-[radial-gradient(circle,rgba(107,191,122,0.5)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 group-hover:scale-[2.5] transition-all duration-700 ease-out z-0 pointer-events-none mix-blend-screen"></div>
                
                {/* Sonar Rings */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#6BBF7A] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] z-0"></div>
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#6BBF7A] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] z-0"></div>
                
                <div className="relative z-10 w-14 h-14 rounded-full bg-white dark:bg-[#111] group-hover:bg-[#6BBF7A] flex items-center justify-center mr-5 border border-[#6BBF7A]/30 shadow-[0_0_15px_rgba(107,191,122,0.2)] group-hover:shadow-[0_0_30px_rgba(107,191,122,0.8)] transition-all duration-500 shrink-0">
                  <Phone className="text-[#6BBF7A] group-hover:text-white dark:group-hover:text-black group-hover:scale-110 transition-all duration-500" size={24} />
                </div>
                <div className="relative z-10 overflow-hidden">
                  <p className="text-[11px] text-gray-500 group-hover:text-[#6BBF7A] font-black uppercase tracking-widest mb-1 transition-colors duration-500 drop-shadow-sm">Phone</p>
                  <span className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-500 block truncate">7411120632</span>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="h-full"
            >
              <TiltCard className="group relative flex items-center p-5 sm:p-6 bg-[#ffffff]/60 dark:bg-[#050505]/80 backdrop-blur-3xl rounded-[2rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-xl hover:border-[#6EB5FF]/50 hover:shadow-[0_0_50px_rgba(110,181,255,0.3)] transition-all duration-500 w-full cursor-pointer">
                <a href="https://www.google.com/maps/search/?api=1&query=Bengaluru,+India" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-50 block w-full h-full cursor-pointer"><span className="sr-only">View Location</span></a>
                
                {/* Volumetric Spotlight */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-40 h-40 bg-[radial-gradient(circle,rgba(110,181,255,0.5)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 group-hover:scale-[2.5] transition-all duration-700 ease-out z-0 pointer-events-none mix-blend-screen"></div>
                
                {/* Sonar Rings */}
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#6EB5FF] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] z-0"></div>
                <div className="absolute top-1/2 left-[3.25rem] -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full border border-[#6EB5FF] opacity-0 group-hover:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] z-0"></div>
                
                <div className="relative z-10 w-14 h-14 rounded-full bg-white dark:bg-[#111] group-hover:bg-[#6EB5FF] flex items-center justify-center mr-5 border border-[#6EB5FF]/30 shadow-[0_0_15px_rgba(110,181,255,0.2)] group-hover:shadow-[0_0_30px_rgba(110,181,255,0.8)] transition-all duration-500 shrink-0">
                  <MapPin className="text-[#6EB5FF] group-hover:text-white dark:group-hover:text-black group-hover:scale-110 transition-all duration-500" size={24} />
                </div>
                <div className="relative z-10">
                  <p className="text-[11px] text-gray-500 group-hover:text-[#6EB5FF] font-black uppercase tracking-widest mb-1 transition-colors duration-500 drop-shadow-sm">Location</p>
                  <span className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-500 block">Bengaluru, India</span>
                </div>
              </TiltCard>
            </motion.div>

          </div>

          {/* Right Column: Animated Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
            className="h-full"
          >
            <TiltCard className="relative p-[2px] rounded-[2.5rem] overflow-hidden group h-full shadow-2xl hover:shadow-[0_0_50px_rgba(232,130,180,0.2)] transition-shadow duration-700">
              {/* Spinning Border Gradient */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#e5e7eb_0%,#E882B4_50%,#e5e7eb_100%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,#050505_0%,#E882B4_50%,#050505_100%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500" 
              />

              <div className="relative z-10 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-3xl rounded-[2.4rem] p-6 md:p-10 w-full h-full">
              
              <div className="mb-10 flex flex-col items-start">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 mb-4 backdrop-blur-md shadow-sm hover:border-[#E882B4]/30 transition-colors"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6BBF7A] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6BBF7A]"></span>
                  </span>
                  <span className="text-xs font-black text-gray-600 dark:text-gray-300 tracking-[0.15em] uppercase">Ready to Work</span>
                </motion.div>
                
                <h3 className="text-3xl md:text-4xl font-black tracking-tighter text-gray-900 dark:text-white relative group cursor-default uppercase">
                  Send a Message
                  <span className="text-[#E882B4] group-hover:text-[#6EB5FF] transition-colors duration-500">.</span>
                  
                  {/* Hover animated underline */}
                  <div className="absolute -bottom-2 left-0 w-12 group-hover:w-full h-1.5 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] rounded-full transition-all duration-700 ease-out opacity-50 group-hover:opacity-100"></div>
                </h3>
              </div>
              
              <form onSubmit={handleSubmit} noValidate className="space-y-6 relative z-10">
                <input type="hidden" name="access_key" value="a2ae481a-9aba-4d67-9eee-cf436b1f4f45" />
                <input type="hidden" name="subject" value="New Submission from Akram Pasha Portfolio" />
                <input type="hidden" name="from_name" value="Portfolio Visitor" />
                
                <div className="relative group/input pt-2 flex flex-col">
                  <div className="relative">
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      placeholder=" "
                      className="block w-full px-2 py-3 text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-black/10 dark:border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-transparent peer transition-colors duration-300 font-medium text-base"
                      onChange={() => setFormErrors(prev => ({...prev, name: undefined}))}
                    />
                    <label htmlFor="name" className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-6 -z-10 origin-[0] peer-focus:left-2 peer-focus:text-[#E882B4] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 text-base pointer-events-none">Your Name</label>
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] peer-focus:w-full transition-all duration-500 ease-out"></div>
                  </div>
                  <AnimatePresence>
                    {formErrors.name && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F4845F]/10 border border-[#F4845F]/20 text-[#F4845F] text-[11px] font-black tracking-widest uppercase w-fit shadow-sm backdrop-blur-sm">
                          <AlertCircle size={14} className="animate-pulse" />
                          {formErrors.name}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="relative group/input pt-2 flex flex-col">
                  <div className="relative">
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      placeholder=" "
                      className="block w-full px-2 py-3 text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-black/10 dark:border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-transparent peer transition-colors duration-300 font-medium text-base"
                      onChange={() => setFormErrors(prev => ({...prev, email: undefined}))}
                    />
                    <label htmlFor="email" className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-6 -z-10 origin-[0] peer-focus:left-2 peer-focus:text-[#E882B4] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 text-base pointer-events-none">Your Email</label>
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] peer-focus:w-full transition-all duration-500 ease-out"></div>
                  </div>
                  <AnimatePresence>
                    {formErrors.email && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F4845F]/10 border border-[#F4845F]/20 text-[#F4845F] text-[11px] font-black tracking-widest uppercase w-fit shadow-sm backdrop-blur-sm">
                          <AlertCircle size={14} className="animate-pulse" />
                          {formErrors.email}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative group/input pt-2 mb-6 flex flex-col">
                  <div className="relative">
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4} 
                      placeholder=" "
                      className="block w-full px-2 py-3 text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-black/10 dark:border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-transparent peer transition-colors duration-300 font-medium text-base resize-none"
                      onChange={() => setFormErrors(prev => ({...prev, message: undefined}))}
                    ></textarea>
                    <label htmlFor="message" className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-6 -z-10 origin-[0] peer-focus:left-2 peer-focus:text-[#E882B4] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 text-base pointer-events-none">Your Message</label>
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E882B4] to-[#6EB5FF] peer-focus:w-full transition-all duration-500 ease-out"></div>
                  </div>
                  <AnimatePresence>
                    {formErrors.message && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F4845F]/10 border border-[#F4845F]/20 text-[#F4845F] text-[11px] font-black tracking-widest uppercase w-fit shadow-sm backdrop-blur-sm">
                          <AlertCircle size={14} className="animate-pulse" />
                          {formErrors.message}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button 
                  type="submit" 
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-4 rounded-2xl bg-black dark:bg-white/5 text-white font-black text-lg uppercase tracking-[0.1em] hover:tracking-[0.15em] shadow-[0_10px_30px_rgba(232,130,180,0.1)] hover:shadow-[0_0_60px_rgba(232,130,180,0.5)] disabled:opacity-50 transition-all duration-500 flex items-center justify-center relative overflow-hidden group/btn border border-[#E882B4]/30 hover:border-transparent"
                >
                  {/* Constantly Shifting Gradient Background */}
                  <motion.div 
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-[#E882B4] via-[#F4845F] to-[#E882B4] bg-[length:200%_auto] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 z-0"
                  />
                  
                  {/* Inner Glare Sweep on Hover */}
                  <div className="absolute inset-0 -translate-x-[150%] group-hover/btn:translate-x-[150%] bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[30deg] transition-transform duration-1000 ease-in-out z-0 pointer-events-none delay-75"></div>

                  <div className="relative z-10 flex items-center justify-center gap-4 transition-colors duration-500 w-full h-full drop-shadow-md">
                  <AnimatePresence mode="wait">
                    {isSubmitting ? (
                      <motion.span 
                        key="sending"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center gap-3"
                      >
                        Sending...
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                        </motion.div>
                      </motion.span>
                    ) : (
                      <motion.span 
                        key="idle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center gap-3 relative overflow-hidden px-2 py-1"
                      >
                        <span className="relative z-10">Send Message</span>
                        <div className="relative w-6 h-6 flex items-center justify-center">
                          {/* Main Icon (Flies Away) */}
                          <Send size={22} className="absolute group-hover/btn:translate-x-12 group-hover/btn:-translate-y-12 group-hover/btn:scale-50 group-hover/btn:opacity-0 transition-all duration-700 ease-in-out text-[#E882B4] group-hover/btn:text-white" />
                          
                          {/* Entering Icon (Flies In) */}
                          <Send size={22} className="absolute -translate-x-12 translate-y-12 scale-50 opacity-0 group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 group-hover/btn:scale-100 group-hover/btn:opacity-100 transition-all duration-700 ease-out delay-100 text-white" />
                        </div>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  </div>
                </motion.button>

                {/* Status Messages Full Overlay */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9, y: -20 }}
                      className="absolute inset-0 bg-white/95 dark:bg-[#050505]/95 backdrop-blur-3xl rounded-[2.4rem] flex flex-col items-center justify-center z-50 text-gray-900 dark:text-white p-8 text-center"
                    >
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }} 
                        animate={{ scale: [0, 1.2, 1], rotate: 0 }} 
                        transition={{ type: "spring", bounce: 0.6, delay: 0.2, duration: 0.8 }}
                        className="w-24 h-24 bg-gradient-to-tr from-[#6BBF7A] to-[#4CA75B] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(107,191,122,0.5)] mb-6"
                      >
                        <CheckCircle2 size={48} className="text-white" />
                      </motion.div>
                      <motion.h4 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: 0.4 }}
                        className="text-3xl font-black mb-4 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400"
                      >
                        Message Sent!
                      </motion.h4>
                      <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        transition={{ delay: 0.6 }}
                        className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm leading-relaxed"
                      >
                        Thanks for reaching out! I'll review your message and get back to you as soon as possible.
                      </motion.p>
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSubmitStatus('idle')}
                        className="px-8 py-4 rounded-xl bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-white font-bold transition-colors border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30"
                      >
                        Send Another Message
                      </motion.button>
                    </motion.div>
                  )}
                  {submitStatus === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9, y: -20 }}
                      className="absolute inset-0 bg-white/95 dark:bg-[#050505]/95 backdrop-blur-3xl rounded-[2.4rem] flex flex-col items-center justify-center z-50 text-gray-900 dark:text-white p-8 text-center"
                    >
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }} 
                        animate={{ scale: [0, 1.2, 1], rotate: 0 }} 
                        transition={{ type: "spring", bounce: 0.6, delay: 0.2, duration: 0.8 }}
                        className="w-24 h-24 bg-gradient-to-tr from-[#F4845F] to-[#E882B4] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(244,132,95,0.5)] mb-6"
                      >
                        <XCircle size={48} className="text-white" />
                      </motion.div>
                      <motion.h4 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: 0.4 }}
                        className="text-3xl font-black mb-4 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400"
                      >
                        Oops!
                      </motion.h4>
                      <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        transition={{ delay: 0.6 }}
                        className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm leading-relaxed"
                      >
                        {errorMessage || "Something went wrong sending your message. Please try again."}
                      </motion.p>
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSubmitStatus('idle')}
                        className="px-8 py-4 rounded-xl bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-white font-bold transition-colors border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30"
                      >
                        Try Again
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
            </TiltCard>
          </motion.div>
          
        </div>
      </div>
      <div className="mt-16 border-t border-black/10 dark:border-white/10 pt-8 pb-8 text-center px-4 relative z-20 flex flex-col items-center">
        <div className="max-w-4xl mx-auto mb-8 space-y-6">
          <div className="text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-300 italic leading-relaxed">
            <AnimatedText text='"Thank you for taking the time to review my portfolio. Behind every great product is someone who cares about solving problems, learning continuously, and delivering impact.' delay={0.2} />
            <AnimatedText text=' I’m ready to be that person on your team."' className="text-[#E882B4]" delay={1.4} />
          </div>
          <motion.p 
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: 2.2, type: "spring", bounce: 0.4 }}
            className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F4845F] via-[#E882B4] to-[#6EB5FF] uppercase tracking-wide mt-8"
          >
            Let’s Build Something Great &rarr;
          </motion.p>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 2.8 }}
            className="h-1 bg-gradient-to-r from-[#F4845F] to-[#E882B4] rounded-full mx-auto mt-8"
          ></motion.div>
        </div>
        
        <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-4">
          © {new Date().getFullYear()} Akram Pasha. Crafted with passion.
        </p>
      </div>
    </section>
  );
}
