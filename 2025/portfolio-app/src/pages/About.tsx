import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Database, Brain, Code2, LineChart } from 'lucide-react';

const About = () => {
    const skills = [
        { name: "Python & Pandas", level: 95, icon: <Code2 className="w-4 h-4" /> },
        { name: "Machine Learning", level: 85, icon: <Brain className="w-4 h-4" /> },
        { name: "SQL & Databases", level: 90, icon: <Database className="w-4 h-4" /> },
        { name: "Data Visualization", level: 80, icon: <LineChart className="w-4 h-4" /> },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-16">
            {/* Header / Bio */}
            <section className="text-center space-y-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary p-1"
                >
                    <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                        {/* Placeholder for Profile Image */}
                        <span className="text-4xl">👨‍💻</span>
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold"
                >
                    Hello, I'm <span className="text-primary">Retra</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-textMuted max-w-2xl mx-auto leading-relaxed"
                >
                    A passionate Data Scientist and Engineer turning raw data into actionable insights.
                    Specializing in building robust data pipelines, predictive models, and scalable algorithms.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center justify-center gap-4"
                >
                    <a href="mailto:hello@example.com" className="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
                        <Mail className="w-5 h-5" />
                    </a>
                    <a href="https://github.com" className="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="https://linkedin.com" className="p-2 rounded-full bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5 text-textMuted hover:text-primary">
                        <Linkedin className="w-5 h-5" />
                    </a>
                </motion.div>
            </section>

            {/* Skills */}
            <section className="grid md:grid-cols-2 gap-12">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">Technical Expertise</h2>
                    <div className="space-y-4">
                        {skills.map((skill, index) => (
                            <motion.div key={index} variants={item} className="space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="flex items-center gap-2">{skill.icon} {skill.name}</span>
                                    <span className="text-primary">{skill.level}%</span>
                                </div>
                                <div className="h-2 bg-surface rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <h2 className="text-2xl font-bold border-l-4 border-secondary pl-4">My Journey</h2>
                    <div className="space-y-8 border-l border-white/10 pl-8 ml-2 relative">
                        {[
                            { year: "2025", role: "Data Scientist", desc: "Building advanced portfolios and solving AoC 2025." },
                            { year: "2023", role: "Data Analyst", desc: "Analyzed large datasets to drive business growth." },
                            { year: "2021", role: "CS Student", desc: "Focusing on AI/ML and Algorithms." },
                        ].map((exp, i) => (
                            <div key={i} className="relative">
                                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-4 border-secondary shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                                <div className="text-sm text-secondary font-mono mb-1">{exp.year}</div>
                                <h3 className="text-lg font-bold">{exp.role}</h3>
                                <p className="text-textMuted text-sm">{exp.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
