import { motion } from 'framer-motion';

import profilePic from '../assets/profile.jpg';

const About = () => {
    return (
        <section id="about" className="section-padding flex flex-col xl:flex-row items-center justify-center gap-24 bg-surface min-h-screen relative overflow-hidden my-32">
            {/* Background decorative circles */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    x: [0, 100, -50, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-[600px] h-[600px] border border-accent-olive/5 rounded-full pointer-events-none" 
            />

            <motion.div 
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", stiffness: 80 }}
                viewport={{ once: true }}
                className="w-full xl:w-1/2 flex flex-col items-start px-8"
            >
                <div className="inline-block px-8 py-3 mb-10 rounded-full border border-border-subtle bg-background text-accent-olive text-xs font-black uppercase tracking-[0.5em] shadow-sm">
                    Inspiration & Vision
                </div>
                
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black mb-12 tracking-tighter text-text-base leading-[0.85]">
                    A brief intro, <br />
                    <span className="text-accent-olive underline decoration-accent-olive/10 underline-offset-8">who am I?</span>
                </h2>
                
                <div className="flex flex-col gap-8">
                    <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl font-medium italic opacity-80">
                        "I am currently pursuing a Bachelor of Technology in Information Technology at Charusat University, where I bridge the gap between human needs and digital solutions."
                    </p>
                    
                    <p className="text-lg md:text-xl text-gray-400 dark:text-gray-500 leading-relaxed max-w-xl font-sans font-normal antialiased">
                        I completed my Diploma in IT from Government Polytechnic Himmatnagar with a <b>CGPA of 9.65</b> (First Rank). My journey is defined by a commitment to excellence and a passion for full-stack innovation.
                    </p>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-16 flex items-center gap-8"
                >
                    <div className="w-16 h-[2px] bg-accent-olive/50" />
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-accent-olive">Based in Gujarat, India</span>
                </motion.div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                className="w-full xl:w-1/2 flex justify-center relative px-8"
            >
                {/* Organic, Morphological Profile "Pod" */}
                <div className="relative w-[300px] md:w-[500px] aspect-[4/5] flex items-center justify-center p-8">
                    {/* Animated outer glow */}
                    <motion.div 
                        animate={{ 
                            borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "30% 60% 70% 40% / 50% 60% 30% 60%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-linear-to-br from-accent-olive/40 to-purple-500/40 blur-3xl opacity-30"
                    />
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="w-full h-full bg-surface border-8 border-white/50 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] z-10 flex flex-col items-center justify-center overflow-hidden transition-all duration-700 rounded-3xl"
                    >
                        <img 
                            src={profilePic} 
                            alt="Kavya Patel" 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
