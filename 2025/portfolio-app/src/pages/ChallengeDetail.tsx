import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Code2, FileText, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import python from 'react-syntax-highlighter/dist/esm/languages/hljs/python';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { cn } from '../lib/utils';
import challengesData from '../data/challenges.json';

// Register languages
SyntaxHighlighter.registerLanguage('python', python);

interface Challenge {
    id: number;
    title: string;
    files: Record<string, string>;
}

const ChallengeDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [challenge, setChallenge] = useState<Challenge | null>(null);
    const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');

    useEffect(() => {
        if (id) {
            const found = (challengesData as unknown as Challenge[]).find(c => c.id === parseInt(id));
            setChallenge(found || null);
        }
    }, [id]);

    if (!challenge) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <div className="text-2xl text-textMuted">Challenge not found</div>
                <Link to="/" className="text-primary hover:underline">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link
                    to="/"
                    className="p-2 rounded-lg bg-surface hover:bg-surfaceHighlight transition-colors border border-white/5"
                >
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <div className="text-sm text-textMuted font-mono mb-1">Challenge {String(challenge.id).padStart(2, '0')}</div>
                    <h1 className="text-3xl font-bold">{challenge.title}</h1>
                </div>
            </div>

            {/* Content Area */}
            <div className="bg-surface border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                {/* Tabs */}
                <div className="flex border-b border-white/5 bg-black/20">
                    <button
                        onClick={() => setActiveTab('problem')}
                        className={cn(
                            "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative",
                            activeTab === 'problem' ? "text-primary" : "text-textMuted hover:text-text"
                        )}
                    >
                        <FileText className="w-4 h-4" />
                        Problem Description
                        {activeTab === 'problem' && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                        )}
                    </button>

                    <button
                        onClick={() => setActiveTab('solution')}
                        className={cn(
                            "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative",
                            activeTab === 'solution' ? "text-secondary" : "text-textMuted hover:text-text"
                        )}
                    >
                        <Code2 className="w-4 h-4" />
                        Python Solution
                        {activeTab === 'solution' && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary" />
                        )}
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 min-h-[500px] bg-background/50">
                    {activeTab === 'problem' ? (
                        <div className="prose prose-invert prose-blue max-w-none">
                            {challenge.files.md ? (
                                <ReactMarkdown>{challenge.files.md}</ReactMarkdown>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-textMuted">
                                    <FileText className="w-12 h-12 mb-4 opacity-20" />
                                    <p>No description available for this challenge.</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="relative group">
                            {challenge.files.py ? (
                                <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">
                                    <div className="flex items-center justify-between px-4 py-2 bg-[#1e1e1e] border-b border-white/5">
                                        <span className="text-xs text-textMuted font-mono">solution.py</span>
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                            <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                        </div>
                                    </div>
                                    <SyntaxHighlighter
                                        language="python"
                                        style={atomOneDark}
                                        customStyle={{ margin: 0, padding: '1.5rem', background: '#1e1e1e' }}
                                        showLineNumbers={true}
                                    >
                                        {challenge.files.py}
                                    </SyntaxHighlighter>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-textMuted">
                                    <Terminal className="w-12 h-12 mb-4 opacity-20" />
                                    <p>No solution code found for this challenge.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChallengeDetail;
