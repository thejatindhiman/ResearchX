import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Lightbulb, BookOpen, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const ChatPage = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: "Hello! I'm your AI research assistant. I can help you understand complex papers, summarize key findings, or answer questions about your documents. What would you like to explore today?",
            timestamp: new Date(Date.now() - 300000)
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const suggestedPrompts = [
        { icon: Lightbulb, text: "Summarize the key findings from my latest paper" },
        { icon: BookOpen, text: "Explain quantum entanglement in simple terms" },
        { icon: TrendingUp, text: "What are the current trends in AI research?" },
    ];

    const mockAIResponses = [
        "Based on the papers in your library, the key finding is that quantum entanglement can be maintained at macroscopic scales under specific thermal conditions. This challenges previous assumptions about decoherence.",
        "Quantum entanglement is a phenomenon where two particles become connected in such a way that the state of one instantly influences the other, regardless of distance. Think of it like having two magic coins that always land on opposite sides.",
        "Current AI research trends include: 1) Large Language Models (LLMs) scaling, 2) Multimodal AI combining vision and language, 3) AI safety and alignment, and 4) Efficient training methods like LoRA and quantization.",
        "I've analyzed your question. Let me break this down into key points for better understanding...",
    ];

    const handleSend = () => {
        if (!inputValue.trim()) return;

        // Add user message
        const userMessage = {
            id: messages.length + 1,
            type: 'user',
            content: inputValue,
            timestamp: new Date()
        };
        setMessages([...messages, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const aiMessage = {
                id: messages.length + 2,
                type: 'ai',
                content: mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)],
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const handlePromptClick = (promptText) => {
        setInputValue(promptText);
    };

    return (
        <div className="h-screen flex flex-col pt-16">
            {/* Header */}
            <div className="border-b border-white/5 bg-background-card/50 backdrop-blur-xl">
                <div className="max-w-4xl mx-auto px-6 py-4">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Sparkles className="text-primary" size={24} />
                        Ask AI
                    </h1>
                    <p className="text-sm text-text-secondary mt-1">
                        Chat with your research assistant
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="max-w-4xl mx-auto space-y-6">
                    <AnimatePresence>
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                                    {/* Avatar */}
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === 'ai'
                                            ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                                            : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                                        }`}>
                                        {message.type === 'ai' ? (
                                            <Sparkles size={16} className="text-white" />
                                        ) : (
                                            <span className="text-white text-xs font-bold">U</span>
                                        )}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'}`}>
                                        <Card className={`p-4 ${message.type === 'ai'
                                                ? 'bg-white/5'
                                                : 'bg-primary/20 border-primary/20'
                                            }`}>
                                            <p className="text-sm text-gray-200 leading-relaxed">{message.content}</p>
                                        </Card>
                                        <span className="text-xs text-text-secondary mt-1">
                                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                <Sparkles size={16} className="text-white" />
                            </div>
                            <Card className="p-4 bg-white/5">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Suggested Prompts (show when no messages) */}
            {messages.length === 1 && (
                <div className="px-6 pb-4">
                    <div className="max-w-4xl mx-auto">
                        <p className="text-sm text-text-secondary mb-3">Suggested prompts:</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {suggestedPrompts.map((prompt, idx) => (
                                <Card
                                    key={idx}
                                    className="p-4 cursor-pointer hover:bg-white/10 transition-all group"
                                    onClick={() => handlePromptClick(prompt.text)}
                                >
                                    <prompt.icon size={18} className="text-primary mb-2" />
                                    <p className="text-xs text-gray-300 group-hover:text-white transition-colors">
                                        {prompt.text}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="border-t border-white/5 bg-background-card/50 backdrop-blur-xl p-6">
                <div className="max-w-4xl mx-auto flex gap-3">
                    <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask anything about your research..."
                        className="flex-1"
                    />
                    <Button onClick={handleSend} className="px-6">
                        <Send size={18} />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
