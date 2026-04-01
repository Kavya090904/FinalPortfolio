import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen pt-24 pb-12 px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center relative overflow-hidden bg-background">
            {/* Artistic Background Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-olive/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none animate-pulse" />
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center z-10 max-w-5xl"
            >
                <motion.span 
                    initial={{ opacity: 0, tracking: '0.5em' }}
                    animate={{ opacity: 1, tracking: '0.2em' }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-8 block dark:text-gray-500"
                >
                    Welcome to my portfolio
                </motion.span>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tighter leading-[0.85] mb-12 text-text-base">
                    Hello, I'm <br />
                    <span className="text-accent-olive">Kavya</span> <span className="text-gray-400 opacity-60">Patel</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 font-semibold mb-12 max-w-4xl mx-auto leading-tight italic">
                    Information Technology Student | Full Stack Developer | MERN Stack Developer | UI/UX & Web Designer | AI & Machine Learning Enthusiast
                </p>

                <p className="text-lg md:text-xl text-gray-400 dark:text-gray-500 max-w-3xl mx-auto mb-16 leading-relaxed font-medium antialiased">
                    I design and develop modern, scalable web applications with a strong focus on user experience and performance. I am passionate about leveraging AI and emerging technologies to solve real-world problems and create impactful digital solutions.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
                    <motion.a 
                        href="#projects"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 bg-accent-olive text-white rounded-full font-bold text-lg shadow-2xl shadow-accent-olive/30 hover:bg-accent-olive/90 transition-all flex items-center gap-3 group"
                    >
                        View Work <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </motion.a>
                    <motion.a 
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 bg-white text-black dark:bg-black dark:text-white border border-gray-200 dark:border-white/10 rounded-full font-bold text-lg shadow-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                    >
                        Talk to Me
                    </motion.a>
                </div>
            </motion.div>

            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 text-gray-300 dark:text-gray-700"
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
};

export default Hero;
