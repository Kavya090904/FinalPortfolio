import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';

const Certifications = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    const certifications = [
        { 
            title: "Generative AI", 
            issuer: "AWS", 
            category: "AI & Cloud", 
            year: "2025",
            color: "from-orange-500/20 to-orange-500/0",
            image: "/certificates/c1.png"
        },
        { 
            title: "UX Design", 
            issuer: "Google", 
            category: "Design", 
            year: "2025",
            color: "from-blue-500/20 to-blue-500/0",
            image: "/certificates/c2.png"
        },
        { 
            title: "Foundational C#", 
            issuer: "Microsoft", 
            category: "Programming", 
            year: "2025",
            color: "from-sky-500/20 to-sky-500/0",
            image: "/certificates/c3.png"
        },
        { 
            title: "Machine Learning", 
            issuer: "IBM", 
            category: "Data Science", 
            year: "2025",
            color: "from-indigo-500/20 to-indigo-500/0",
            image: "/certificates/c5.png"
        },
        { 
            title: "Data Structures", 
            issuer: "NPTEL", 
            category: "Algorithms", 
            year: "2024",
            color: "from-emerald-500/20 to-emerald-500/0",
            image: "/certificates/c4.png"
        },
        { 
            title: "Blockchain Foundation", 
            issuer: "KBA", 
            category: "Web3", 
            year: "2026",
            color: "from-purple-500/20 to-purple-500/0",
            image: "/certificates/c6.png" 
        },
        { 
            title: "UX Job Simulation", 
            issuer: "Forage", 
            category: "Design", 
            year: "2025",
            color: "from-green-500/20 to-green-500/0",
            image: "/certificates/c7.png" 
        },
        { 
            title: "Cloud Developing", 
            issuer: "AWS Academy", 
            category: "AI & Cloud", 
            year: "2026",
            color: "from-yellow-500/20 to-yellow-500/0",
            image: "/certificates/c8.png" 
        },
        { 
            title: "Flutter & Dart", 
            issuer: "IBM", 
            category: "Mobile App", 
            year: "2026",
            color: "from-blue-600/20 to-blue-600/0",
            image: "/certificates/c9.png" 
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="certifications" className="section-padding flex flex-col items-center justify-center bg-background relative overflow-hidden py-32">
            {/* Elegant Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

            <div className="w-full max-w-7xl mx-auto z-10 relative">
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
                            Credentials
                        </span>
                        <span className="w-8 h-[1px] bg-[#9da781]" />
                    </div>
                    
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-sans font-black text-text-base tracking-tighter uppercase leading-[0.9] mb-8">
                        Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9da781] to-gray-500">Recognition</span>
                    </h2>
                    
                    <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-light max-w-2xl leading-relaxed">
                        Industry-standard certifications validating expertise across full-stack development, cloud architecture, and emerging technologies.
                    </p>
                </motion.div>

                {/* Extraordinary Grid Layout */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full"
                >
                    {certifications.map((cert) => (
                        <motion.div 
                            key={cert.title}
                            variants={itemVariants}
                            className={`group relative ${cert.image ? 'cursor-pointer' : ''}`}
                            onClick={() => cert.image && setSelectedCert(cert)}
                        >
                            {/* Card Background Glow */}
                            <div className="absolute inset-0 bg-gradient-to-r from-[#9da781]/0 via-[#9da781]/10 to-[#9da781]/0 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            
                            {/* Actual Card */}
                            <div className="relative h-full p-8 md:p-10 bg-white/50 dark:bg-[#111]/50 backdrop-blur-xl rounded-3xl border border-gray-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-[#9da781]/50 hover:shadow-2xl hover:shadow-[#9da781]/10 flex flex-col justify-between">
                                
                                {/* Background Gradient Sweep */}
                                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${cert.color} opacity-0 group-hover:opacity-50 transition-opacity duration-700 rounded-full blur-3xl`} />
                                
                                {/* Issuer Watermark */}
                                <div className="absolute -right-4 -bottom-4 text-[6rem] font-black text-gray-900/[0.03] dark:text-white/[0.02] tracking-tighter select-none pointer-events-none group-hover:scale-110 transition-transform duration-700">
                                    {cert.issuer}
                                </div>

                                <div>
                                    <div className="flex justify-between items-start mb-12 relative z-10">
                                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
                                            <ShieldCheck size={14} className="text-[#9da781]" />
                                            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-600 dark:text-gray-300">
                                                {cert.category}
                                            </span>
                                        </div>
                                        <div className="text-xs font-bold tracking-widest text-gray-400">
                                            {cert.year}
                                        </div>
                                    </div>

                                    <div className="relative z-10">
                                        <div className="text-sm font-bold tracking-[0.2em] text-[#9da781] uppercase mb-3">
                                            {cert.issuer}
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-sans font-bold text-text-base tracking-tight leading-tight group-hover:text-[#9da781] transition-colors duration-300">
                                            {cert.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Floating Icon Reveal */}
                                {cert.image && (
                                    <div className="absolute bottom-10 right-10 w-12 h-12 bg-white dark:bg-[#222] rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl border border-gray-100 dark:border-gray-800 delay-100 pointer-events-none">
                                        <ExternalLink size={20} className="text-[#9da781]" />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Modal Lightbox */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/60 backdrop-blur-md"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="relative w-full max-w-5xl max-h-[90vh] bg-surface rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-4 md:p-6 border-b border-border-subtle bg-white/50 dark:bg-black/50 backdrop-blur-md z-10">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-sans font-bold text-text-base tracking-tight">
                                        {selectedCert.title}
                                    </h3>
                                    <p className="text-sm font-bold tracking-widest text-[#9da781] uppercase mt-1">
                                        {selectedCert.issuer} — {selectedCert.year}
                                    </p>
                                </div>
                                <button 
                                    onClick={() => setSelectedCert(null)}
                                    className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-text-base hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                    aria-label="Close"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            
                            {/* Modal Image Body */}
                            <div className="relative flex-1 bg-gray-100 dark:bg-[#0a0a0a] overflow-auto flex items-center justify-center p-4 min-h-[50vh]">
                                <img 
                                    src={selectedCert.image} 
                                    alt={`${selectedCert.title} Certificate`}
                                    className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML += '<div class="text-gray-400 text-center p-8"><p class="text-xl font-bold mb-2">Image Setup Required</p><p class="text-sm border border-gray-300 dark:border-gray-700 p-4 rounded-lg bg-white dark:bg-gray-900 shadow-inner mt-4">Please download your certificate image and save it inside your project at:<br/><br/><code class="bg-gray-100 dark:bg-black p-2 rounded text-blue-500 font-mono">D:\\newportfolio\\public' + selectedCert.image + '</code></p></div>';
                                    }}
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
