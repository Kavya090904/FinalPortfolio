import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="py-12 px-6 md:px-12 lg:px-24 bg-[var(--bg-color)] border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 transition-colors duration-300 relative z-50">
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-2xl font-display font-bold tracking-tighter"
            >
                Kavya <span className="text-accent-olive">Patel.</span>
            </motion.div>
            
            <p className="text-sm font-medium text-gray-500 text-center md:text-left font-sans antialiased">
                © {new Date().getFullYear()} Kavya Patel. Built with React, Tailwind & Framer Motion.
            </p>
            
            <div className="flex gap-8">
                <a href="#about" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">About</a>
                <a href="#projects" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">Projects</a>
                <a href="#contact" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors">Contact</a>
            </div>
        </footer>
    );
};

export default Footer;
