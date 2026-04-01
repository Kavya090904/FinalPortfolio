import { motion } from 'framer-motion';
import { Code2, Settings, Palette, Brain, Globe, Cpu } from 'lucide-react';

const Skills = () => {
    const categories = [
        { icon: <Palette size={32} />, label: "UI/UX" },
        { icon: <Code2 size={32} />, label: "Languages" },
        { icon: <Globe size={32} />, label: "Frontend" },
        { icon: <Settings size={32} />, label: "Backend" }
    ];

    const skillBars = [
        { name: "Frontend: React.js, Next.js, Responsive UI", level: 90 },
        { name: "Backend: Node.js, Express.js, REST APIs", level: 85 },
        { name: "Languages: JavaScript, Python, Java, HTML/CSS", level: 85 },
        { name: "Databases: MongoDB, SQL, Supabase", level: 80 },
        { name: "Tools: Git, GitHub, VS Code, Vercel", level: 90 },
        { name: "UI/UX: Figma, Wireframing, Prototyping", level: 85 },
        { name: "Concepts: MVC, SOLID Principles", level: 75 },
        { name: "Other: Basic Knowledge of AWS", level: 60 }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="section-padding flex flex-col items-center justify-center bg-background min-h-screen relative overflow-hidden">
            <div className="w-full max-w-7xl z-10 px-4">
                {/* Header Section: Dribbble Style */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-8">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <span className="text-accent-olive font-display text-lg mb-4 block italic">My Professional</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tighter text-text-base leading-tight">
                            Background Skills and <br /> Accomplishments
                        </h2>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-xs text-left md:text-right"
                    >
                        <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed italic">
                            Developing modern, scalable web applications with a focus on high-performance user experiences and AI-driven solutions.
                        </p>
                    </motion.div>
                </div>

                {/* Circular Category Icons */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-between items-center gap-8 mb-32"
                >
                    {categories.map((cat, idx) => (
                        <motion.div 
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ scale: 1.1, borderColor: "var(--accent-color)" }}
                            className="w-32 md:w-44 aspect-square rounded-full border-2 border-border-subtle flex flex-col items-center justify-center gap-4 group transition-all cursor-default hover:bg-surface/50"
                        >
                            <div className="text-text-base group-hover:text-accent-olive transition-colors">
                                {cat.icon}
                            </div>
                            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-400">{cat.label}</span>
                        </motion.div>
                    ))}
                    {/* Decorative separator or extra icon */}
                    <div className="hidden lg:block w-32 md:w-44 aspect-square rounded-full border-2 border-dashed border-border-subtle flex items-center justify-center opacity-30">
                        <Cpu size={32} />
                    </div>
                </motion.div>

                {/* Progress Bars Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-12">
                    {skillBars.map((skill, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="flex flex-col gap-4"
                        >
                            <div className="flex justify-between items-end">
                                <span className="text-base md:text-lg font-display font-black text-text-base tracking-tight">{skill.name}</span>
                                <span className="text-xs md:text-sm font-bold text-gray-400">{skill.level}%</span>
                            </div>
                            <div className="h-[2px] w-full bg-border-subtle overflow-hidden relative">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    viewport={{ once: true }}
                                    className="absolute top-0 left-0 h-full bg-accent-olive"
                                />
                                <motion.div 
                                    initial={{ left: 0 }}
                                    whileInView={{ left: `${skill.level}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    viewport={{ once: true }}
                                    className="absolute -top-1 w-2 h-2 rounded-full bg-accent-olive shadow-lg shadow-accent-olive/50"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-accent-olive/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-purple-500/5 blur-[150px] rounded-full" />
            </div>
        </section>
    );
};

export default Skills;
