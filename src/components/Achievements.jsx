import { motion } from 'framer-motion';

const Achievements = () => {
    const achievements = [
        {
            org: "GOVERNMENT POLYTECHNIC HIMMATNAGAR",
            title: "1st Rank in Diploma (Information Branch)",
            description: "Secured 1st Rank in Diploma (Information Branch) at Government Polytechnic Himmatnagar."
        },
        {
            org: "IIT GANDHINAGAR — ODOO HACKATHON",
            title: "Top 75 Teams Globally",
            description: "Selected among the Top 75 teams out of 3700+ in the Odoo Hackathon held at IIT Gandhinagar."
        },
        {
            org: "ODOO & GUJARAT VIDYAPITH",
            title: "Top 50 Teams Globally",
            description: "Selected among the Top 50 teams out of 2500+ in the Odoo Hackathon organized by Odoo and Gujarat Vidyapith."
        },
        {
            org: "HACK4DELHI — NATIONAL LEVEL",
            title: "Top 15 Teams in Civic Domain",
            description: "Selected among the Top 60 teams out of 4800+ registrations in the Hack4Delhi National Level Hackathon, and ranked in the Top 15 teams in the Civic Domain."
        },
        {
            org: "HACK FOR GREEN BHARAT",
            title: "Ranked in Top 15% Globally",
            description: "Selected in Hack for Green Bharat, a national innovation showcase, and ranked in the Top 15% (400/2500+ teams)."
        }
    ];

    return (
        <section id="achievements" className="section-padding flex flex-col items-center justify-center bg-background py-32 relative overflow-hidden">
            {/* Background elements for uniqueness */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#9da781] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500 opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

            <div className="w-full max-w-6xl mx-auto z-10">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col mb-20 md:mb-32 pl-4 md:pl-0"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "40px" }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-[2px] bg-[#9da781]" 
                        />
                        <span className="text-sm font-bold tracking-[0.3em] text-[#9da781] uppercase">
                            Milestones
                        </span>
                    </div>
                    
                    {/* Unique Typography effect */}
                    <div className="relative inline-block overflow-hidden pb-4">
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-sans font-black text-transparent tracking-tighter uppercase leading-[0.9] bg-clip-text bg-linear-to-r from-text-base to-gray-400 dark:to-gray-600">
                            ACHIEVEMENTS
                        </h2>
                    </div>
                </motion.div>

                {/* Unique List View */}
                <div className="w-full relative">
                    <div className="absolute left-[24px] md:left-[32px] top-0 bottom-0 w-[1px] bg-gray-200 dark:bg-gray-800" />
                    
                    <div className="flex flex-col gap-6 w-full relative z-10">
                        {achievements.map((ach, idx) => {
                            return (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="group relative flex items-start gap-8 md:gap-14 p-6 md:p-8 rounded-[2rem] hover:bg-white dark:hover:bg-[#111] border border-transparent hover:border-gray-100 dark:hover:border-gray-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
                                >
                                    {/* Minimal Professional Node */}
                                    <div className="relative shrink-0 flex items-center justify-center w-5 h-5 rounded-full border border-gray-300 dark:border-gray-600 bg-background z-10 mt-3 group-hover:border-[#9da781] transition-colors duration-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600 group-hover:bg-[#9da781] transition-colors duration-500" />
                                    </div>

                                    <div className="flex-1 flex flex-col pt-0 md:flex-row gap-6 md:gap-10 justify-between z-10 w-full">
                                        <div className="flex flex-col flex-1 max-w-3xl">
                                            <div className="inline-flex flex-wrap items-center gap-3 mb-4">
                                                <span className="text-xs font-bold tracking-[0.15em] text-[#9da781] uppercase">
                                                    {ach.org}
                                                </span>
                                                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700 mx-1 hidden sm:block"></span>
                                                <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 delay-100">
                                                    Verified
                                                </span>
                                            </div>
                                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-sans font-bold text-text-base tracking-tight mb-4 group-hover:text-[#9da781] transition-colors duration-300">
                                                {ach.title}
                                            </h3>
                                            <p className="text-base md:text-[19px] text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                                                {ach.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Background Index Number */}
                                    <div className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-[4rem] md:text-[6rem] lg:text-[7rem] font-sans font-black text-gray-900/[0.03] dark:text-white/[0.02] pointer-events-none select-none transition-transform duration-500 group-hover:scale-110 group-hover:text-gray-900/[0.05] dark:group-hover:text-white/[0.04]">
                                        0{idx + 1}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
