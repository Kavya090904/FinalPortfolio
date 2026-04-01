import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { 
    ExternalLink, GitGraph, ArrowLeft, CheckCircle2, 
    Cpu, Database, Layout, Shield, Zap, 
    MessageSquare, Globe, Code, Layers 
} from 'lucide-react';
import { useEffect } from 'react';

const ProjectDetail = () => {
    const { projectId } = useParams();
    const project = projects.find(p => p.id === projectId);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!project) return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
            <div className="text-center">
                <h1 className="text-4xl font-display font-black mb-4">Project Not Found</h1>
                <Link to="/" className="text-accent-olive font-bold hover:underline">Back to Home</Link>
            </div>
        </div>
    );

    const IconMap = {
        Shield: <Shield size={24} />,
        Zap: <Zap size={24} />,
        Cpu: <Cpu size={24} />,
        Layout: <Layout size={24} />,
        MessageSquare: <MessageSquare size={24} />,
        Globe: <Globe size={24} />
    };

    return (
        <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans selection:bg-accent-olive/30 pb-32">
            {/* Header / Hero Section */}
            <header className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-12 font-bold transition-colors group">
                    <ArrowLeft size={18} />
                    Back to Project Selection
                </Link>

                <div className="flex flex-col gap-6">
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter"
                    >
                        {project.title}
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl text-gray-400 font-medium max-w-4xl"
                    >
                        {project.tagline}
                    </motion.p>
                </div>

                {/* Main Image View */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="mt-16 rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#111] shadow-2xl group flex justify-center items-center"
                >
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full max-h-[50vh] md:max-h-[70vh] object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-700 py-4"
                    />
                </motion.div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {project.stats.map((stat, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className="bg-[#111] border border-white/5 p-6 rounded-3xl"
                        >
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">{stat.label}</p>
                            <p className="text-lg font-black text-white">{stat.value}</p>
                        </motion.div>
                    ))}
                </div>
            </header>

            {/* Project Details Content */}
            <main className="max-w-7xl mx-auto px-8 space-y-32">
                
                {/* Links Section */}
                <section className="flex flex-wrap gap-4">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-white/10 text-black dark:text-white rounded-full font-black text-sm tracking-widest hover:bg-white/90 dark:hover:bg-white/20 transition-all">
                            <GitGraph size={18} /> GITHUB CODE
                        </a>
                    )}
                    <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-8 py-4 bg-accent-olive text-white rounded-full font-black text-sm tracking-widest hover:opacity-90 transition-all shadow-[0_0_20px_rgba(107,142,35,0.3)]">
                        <Globe size={18} /> LIVE DEMO
                    </a>
                </section>

                {/* Context & Problem Section */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="space-y-8">
                        <h2 className="text-2xl font-display font-black text-white italic underline decoration-accent-olive/50 underline-offset-8">Context & Problem</h2>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            {project.context}
                        </p>
                        <div className="space-y-4">
                            {project.problem.map((p, i) => (
                                <div key={i} className="flex gap-4 p-4 bg-[#111] border border-white/5 rounded-2xl">
                                    <div className="mt-1 text-red-500/70">●</div>
                                    <p className="text-sm text-gray-300 font-medium">{p}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-[#111] border border-white/5 p-12 rounded-[3rem] flex flex-col justify-center gap-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-accent-olive">Our Solution</h3>
                        <p className="text-2xl font-display font-bold text-white leading-snug">
                            {project.solution}
                        </p>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                                className="text-sm font-bold text-accent-olive hover:underline cursor-pointer transition-all"
                            >
                                Explore Features →
                            </button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="space-y-16">
                    <div className="text-center space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-gray-500">How It Works</h2>
                        <h3 className="text-4xl md:text-5xl font-display font-black text-white">System Capabilities</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {project.features.map((feature, i) => (
                            <motion.div 
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-[#111] border border-white/5 p-10 rounded-[2.5rem] space-y-6 group hover:border-accent-olive/30 transition-all"
                            >
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-accent-olive group-hover:scale-110 transition-transform">
                                    {IconMap[feature.icon]}
                                </div>
                                <h4 className="text-xl font-display font-black text-white tracking-tight">{feature.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Tech Implementation Section */}
                <section className="bg-white/5 border border-white/10 rounded-[4rem] p-12 md:p-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent-olive/10 blur-[120px] -mr-48 -mt-48" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-12">
                            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-accent-olive mb-12">Technical Framework</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                                {project.techStack.map((tech, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex items-center gap-3 mb-4">
                                            {i === 0 && <Layout size={18} className="text-gray-400" />}
                                            {i === 1 && <Code size={18} className="text-gray-400" />}
                                            {i === 2 && <Layers size={18} className="text-gray-400" />}
                                            {i === 3 && <Cpu size={18} className="text-gray-400" />}
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{tech.label}</span>
                                        </div>
                                        <p className="text-lg font-black text-white">{tech.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Roadmap Section */}
                <section className="max-w-4xl mx-auto space-y-12">
                    <h2 className="text-2xl font-display font-black text-white text-center italic">Future Goals & Roadmap</h2>
                    <div className="space-y-6">
                        {project.roadmap.map((goal, i) => (
                            <div key={i} className="flex items-center gap-6 p-8 bg-[#111] border border-white/5 rounded-3xl hover:border-accent-olive/20 transition-colors">
                                <div className="text-2xl font-display font-black text-gray-800 dark:text-gray-200">0{i+1}</div>
                                <p className="text-gray-300 font-medium">{goal}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Extra Images - Zoom Effect */}
                <section className="space-y-12">
                    <h2 className="text-xs font-black uppercase tracking-[0.4em] text-gray-500 text-center">Visual Gallery</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {project.images.map((img, i) => (
                            <div key={i} className="group relative aspect-[4/3] rounded-[3rem] overflow-hidden bg-white dark:bg-[#111] cursor-pointer flex items-center justify-center">
                                <motion.img 
                                    src={img} 
                                    alt={`Gallery ${i}`}
                                    whileHover={{ scale: 1.05 }}
                                    className="w-full h-full object-contain p-8 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ProjectDetail;
