// Experience.jsx
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export const Experience = () => {
    const experiences = [
        {
            title: "UI/UX & MERN Stack Intern",
            company: "Indux Solar",
            period: "April 2025 – August 2025",
            location: "Pune, Maharashtra",
            description: [
                "Designed user-friendly UI layouts which improved user engagement.",
                "Worked on frontend and backend parts of the application using MERN Stack.",
                "Improved application performance by optimizing database queries and frontend rendering.",
                "Collaborated with team members for building robust and scalable applications."
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="experience" className="section-padding flex flex-col items-center justify-center bg-background">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tighter text-text-base">
                    My <span className="gradient-text">Journey</span>
                </h2>
                <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto italic">
                    Professional experiences and contributions to the industry.
                </p>
            </motion.div>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="w-full max-w-4xl relative"
            >
                <div className="hidden md:block absolute left-8 top-0 bottom-0 w-[1px] bg-linear-to-b from-accent-olive/50 to-purple-500/50 opacity-30" />

                {experiences.map((exp, idx) => (
                    <motion.div 
                        key={exp.title}
                        variants={itemVariants}
                        className="relative pl-0 md:pl-24 mb-16 last:mb-0 group"
                    >
                        <div className="hidden md:block absolute left-[29px] top-4 w-4 h-4 rounded-full bg-surface border-[3px] border-accent-olive z-10 group-hover:scale-125 transition-transform duration-300" />
                        
                        <div className="bg-surface p-10 rounded-[2.5rem] shadow-xl border border-border-subtle transition-all duration-300">
                            <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 text-text-base">{exp.title}</h3>
                                    <div className="flex gap-6 text-sm font-semibold uppercase tracking-widest text-accent-olive">
                                        <div className="flex items-center gap-2"><Briefcase size={16} /> {exp.company}</div>
                                        <div className="flex items-center gap-2"><MapPin size={16} /> {exp.location}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 px-6 py-3 bg-gray-50 dark:bg-white/5 rounded-full text-sm font-bold text-gray-400">
                                    <Calendar size={18} /> {exp.period}
                                </div>
                            </div>

                            <ul className="space-y-5">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex gap-5 text-lg text-gray-500 dark:text-gray-400 leading-relaxed font-sans font-normal antialiased text-left">
                                        <div className="w-2.5 h-2.5 rounded-full bg-accent-olive shrink-0 mt-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Experience;
