import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, GitBranch, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = formData;
        
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
        window.location.href = `mailto:kavyakalpesh994@gmail.com?subject=${subject}&body=${body}`;
        
        // Optional: clear form
        setFormData({ name: '', email: '', message: '' });
    };

    const contactLinks = [
        { icon: <Mail size={18} />, label: "Email", info: "kavyakalpesh994@gmail.com", href: "mailto:kavyakalpesh994@gmail.com" },
        { icon: <Phone size={18} />, label: "Phone", info: "+91 9725077780", href: "tel:+919725077780" },
        { icon: <Globe size={18} />, label: "LinkedIn", info: "linkedin.com/in/kavya-patel", href: "https://linkedin.com/in/kavya-patel" },
        { icon: <GitBranch size={18} />, label: "GitHub", info: "github.com/Kavya090904", href: "https://github.com/Kavya090904" }
    ];

    return (
        <section id="contact" className="section-padding flex flex-col items-center justify-center bg-background min-h-screen relative overflow-hidden py-32">
            <div className="w-full max-w-6xl mx-auto z-10 relative">
                
                {/* Header Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center mb-24"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="w-8 h-[1px] bg-[#9da781]" />
                        <span className="text-sm font-bold tracking-[0.3em] text-[#9da781] uppercase">
                            Connect
                        </span>
                        <span className="w-8 h-[1px] bg-[#9da781]" />
                    </div>
                    
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-sans font-black text-text-base tracking-tighter uppercase leading-[0.9] mb-8">
                        Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9da781] to-gray-500">Touch</span>
                    </h2>
                    
                    <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-light max-w-2xl leading-relaxed">
                        I'm currently available for new projects and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between z-20 relative relative">
                    
                    {/* Left Contact Details Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-[40%] flex flex-col gap-6"
                    >
                        {contactLinks.map((link, idx) => (
                            <a 
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group p-8 bg-white/50 dark:bg-[#111]/50 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-white/5 flex items-center gap-6 hover:-translate-y-1 hover:border-[#9da781]/50 hover:shadow-xl transition-all duration-300 pointer-events-auto"
                            >
                                <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center group-hover:bg-[#9da781] group-hover:border-[#9da781] group-hover:text-white transition-all duration-300 text-gray-500 dark:text-gray-400 shrink-0">
                                    {link.icon}
                                </div>
                                <div className="flex flex-col overflow-hidden">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-[#9da781] uppercase mb-1">
                                        {link.label}
                                    </span>
                                    <span className="text-base md:text-lg font-bold text-text-base group-hover:text-[#9da781] transition-colors truncate">
                                        {link.info}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    {/* Right Minimalist Form Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-[55%]"
                    >
                        <form 
                            onSubmit={handleSubmit}
                            className="bg-white/50 dark:bg-[#111]/50 backdrop-blur-md p-10 md:p-12 rounded-3xl border border-gray-200 dark:border-white/5 flex flex-col gap-8 shadow-xl pointer-events-auto relative z-30"
                        >
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold tracking-[0.15em] text-gray-500 uppercase ml-2">Name</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-background border border-gray-200 dark:border-gray-800 rounded-full py-4 px-6 text-text-base text-lg font-medium focus:outline-hidden focus:ring-2 focus:ring-[#9da781] focus:border-transparent transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold tracking-[0.15em] text-gray-500 uppercase ml-2">Email</label>
                                <input 
                                    type="email" 
                                    placeholder="example@gmail.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-background border border-gray-200 dark:border-gray-800 rounded-full py-4 px-6 text-text-base text-lg font-medium focus:outline-hidden focus:ring-2 focus:ring-[#9da781] focus:border-transparent transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold tracking-[0.15em] text-gray-500 uppercase ml-2">Message</label>
                                <textarea 
                                    rows="4"
                                    placeholder="How can I help you?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    className="w-full bg-background border border-gray-200 dark:border-gray-800 rounded-3xl py-6 px-6 text-text-base text-lg font-medium focus:outline-hidden focus:ring-2 focus:ring-[#9da781] focus:border-transparent transition-all resize-none placeholder:text-gray-400 dark:placeholder:text-gray-600"
                                />
                            </div>

                            <motion.button 
                                type="submit"
                                whileHover={{ scale: 1.02, backgroundColor: '#8b9474' }}
                                whileTap={{ scale: 0.98 }}
                                className="mt-4 w-full bg-[#9da781] text-white py-5 px-8 rounded-full font-bold text-sm tracking-[0.2em] uppercase shadow-xl flex items-center justify-center gap-4 group transition-colors cursor-pointer"
                            >
                                Send Message <Send size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
            {/* Soft Ambient Background Elements moved to absolute bottom of z-index */}
            <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-[#9da781] opacity-[0.03] blur-[150px] rounded-full pointer-events-none z-0" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-purple-500 opacity-[0.03] blur-[150px] rounded-full pointer-events-none z-0" />
        </section>
    );
};

export default Contact;
