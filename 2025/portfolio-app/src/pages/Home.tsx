import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowRight, Database, Cpu, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Challenge {
    id: number;
    title: string;
    files: Record<string, string>;
}

import challengesData from '../data/challenges.json';

const Home = () => {
    const [challenges, setChallenges] = useState<Challenge[]>([]);

    useEffect(() => {
        // In a real app, might fetch. Here we load from JSON.
        // The JSON import might need type assertion or mapped
        setChallenges(challengesData as unknown as Challenge[]);
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center space-y-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-4"
                >
                    <Activity className="w-4 h-4" />
                    <span>Data Engineering & Algorithms</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight"
                >
                    Solving <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Complex Problems</span><br />
                    with Elegant Code
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-textMuted max-w-2xl mx-auto text-lg"
                >
                    A collection of algorithmic challenges and data processing solutions.
                    Exploring efficiency, readability, and modern Python practices.
                </motion.p>
            </section>

            {/* Stats / Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: Database, label: "Data Structures", bg: "bg-blue-500/10", color: "text-blue-400" },
                    { icon: Cpu, label: "Algorithms", bg: "bg-purple-500/10", color: "text-purple-400" },
                    { icon: Terminal, label: "Python Solutions", bg: "bg-green-500/10", color: "text-green-400" },
                ].map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + (i * 0.1) }}
                        key={i}
                        className={`p-6 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-sm flex items-center justify-center gap-4 ${stat.color}`}
                    >
                        <div className={`p-3 rounded-xl ${stat.bg}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <span className="font-semibold text-lg text-text">{stat.label}</span>
                    </motion.div>
                ))}
            </div>

            {/* Challenge Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {challenges.map((challenge) => (
                    <Link to={`/challenge/${challenge.id}`} key={challenge.id} className="block">
                        <motion.div
                            variants={item}
                            className="group relative bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] flex flex-col h-full"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                                <Terminal className="w-24 h-24" />
                            </div>

                            <div className="p-6 flex flex-col h-full relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="text-3xl font-mono font-bold text-primary/50 group-hover:text-primary transition-colors">
                                        {String(challenge.id).padStart(2, '0')}
                                    </div>
                                    <div className="px-2 py-1 bg-white/5 rounded text-xs font-mono text-textMuted uppercase">
                                        Python
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                    {challenge.title}
                                </h3>

                                <div className="mt-auto pt-6 flex items-center text-sm text-textMuted group-hover:text-accent transition-colors gap-2">
                                    <span>View Solution</span>
                                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </motion.div>
        </div>
    );
};

export default Home;
