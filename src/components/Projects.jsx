import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { projects } from '../data/projects';

const Projects = () => {
    const [filter, setFilter] = useState('ALL');
    
    const categories = ['ALL', 'HACKATHON PROJECT', 'ACADEMIC PROJECT', 'CLIENT PROJECT'];

    const filteredProjects = filter === 'ALL' 
        ? projects 
        : projects.filter(p => p.category?.toUpperCase() === filter);

    return (
        <section id="projects" className="section-padding bg-background/50 min-h-screen my-32">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12 md:gap-0">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter text-text-base mb-2">
                             Latest projects
                        </h2>
                    </motion.div>

                    {/* Filter Bar */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap gap-4 md:gap-8"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`text-[10px] md:text-xs font-black tracking-[0.2em] transition-all duration-300 relative pb-1
                                    ${filter === cat ? 'text-accent-olive' : 'text-gray-400 hover:text-text-base'}
                                `}
                            >
                                {cat}
                                {filter === cat && (
                                    <motion.div 
                                        layoutId="activeFilter"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-olive"
                                    />
                                )}
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
                    {filteredProjects.map((project, idx) => (
                        <motion.div 
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group flex flex-col"
                        >
                            {/* Card Image Container */}
                            <Link to={`/project/${project.id}`}>
                                <div className="relative aspect-square md:aspect-[4/3] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white dark:bg-[#111] shadow-2xl border border-border-subtle group-hover:shadow-accent-olive/10 transition-all duration-700 flex items-center justify-center">
                                    {project.image ? (
                                        <motion.img 
                                            src={project.image} 
                                            alt={project.title}
                                            whileHover={{ scale: 1.05 }}
                                            className="w-full h-full object-contain p-4 transition-transform duration-1000"
                                        />
                                    ) : (
                                        <div className={`w-full h-full bg-linear-to-br ${project.gradient} flex items-center justify-center p-12`}>
                                            <span className="text-8xl md:text-[10rem] font-display font-black text-white/20 select-none">
                                                {project.title.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                    
                                    {/* Overlay for Aesthetic Depth */}
                                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                                </div>
                            </Link>

                            {/* Card Footer Info */}
                            <div className="mt-8 px-2 flex justify-between items-end">
                                <div>
                                    <h4 className="text-2xl md:text-3xl font-display font-black text-text-base tracking-tighter transition-colors group-hover:text-accent-olive">
                                        {project.id === 'clean-air-gov' ? 'CLEANAIRGOV - AI MONITORING' : project.title}
                                    </h4>
                                </div>
                                <Link 
                                    to={`/project/${project.id}`}
                                    className="relative text-xs md:text-sm font-black tracking-widest text-text-base pb-1 group-hover:text-accent-olive transition-all after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent-olive/30 group-hover:after:bg-accent-olive after:scale-x-100 group-hover:after:scale-x-110 after:transition-all after:origin-left"
                                >
                                    Read More
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
