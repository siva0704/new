import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import FileCard from '../components/FileCard';
import CyberInput from '../components/CyberInput';
import CyberButton from '../components/CyberButton';
import { useStorage } from '../context/StorageContext';
import { Search, Filter, Plus } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

import { Trash2 } from 'lucide-react';
import { useBlackHole } from '../context/BlackHoleContext';

const DocumentsVault = () => {
    const { data, addDocument, deleteDocument } = useStorage();
    const { consume } = useBlackHole();
    const [activeTab, setActiveTab] = useState('ALL');
    const [searchTerm, setSearchTerm] = useState('');

    // Dynamic Categories from Data (Smart Sorting)
    const categories = ['ALL', ...new Set(data.documents.map(d => d.category))].sort();

    // Filter logic
    const filteredDocs = data.documents.filter(doc => {
        const matchesTab = activeTab === 'ALL' || doc.category === activeTab;
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const handleUpload = () => {
        // Simulating file upload with random names to test Auto-Categorization
        const names = [
            'Project_Alpha_Specs.pdf',
            'Invoice_Q1_2024.pdf',
            'Deployment_Log.txt',
            'New_Asset_01.png',
            'Confidential_Agreement.docx',
            'Server_Report_ERR.log'
        ];
        const randomName = names[Math.floor(Math.random() * names.length)];

        addDocument({
            name: randomName,
            type: randomName.split('.').pop(),
            size: (Math.random() * 10 + 1).toFixed(1) + ' MB',
            urgency: Math.random() > 0.8 // Random urgency
        });
    };

    const handleDelete = (e, id) => {
        e.stopPropagation();
        // Capture the visual bounds of the card for the animation start point
        const rect = e.target.closest('.file-card-container').getBoundingClientRect();

        consume(id, rect); // Trigger Black Hole Animation
        setTimeout(() => deleteDocument(id), 200); // Logic Delete
    };

    return (
        <div className="flex flex-col h-full gap-6">
            {/* HEADER & FILTERS */}
            <GlassCard className="p-4" variant="elevated">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
                    <h1 className="text-2xl font-display font-bold text-white-soft">DOCUMENT <span className="text-cyber-blue">VAULT</span></h1>

                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <input
                                type="text"
                                placeholder="Search files..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-bg-void/50 border border-white-line rounded px-4 py-2 text-sm text-white focus:border-cyber-blue outline-none"
                            />
                            <Search className="absolute right-3 top-2.5 text-white-dim w-4 h-4" />
                        </div>
                        <CyberButton variant="primary" size="sm" icon={Plus} onClick={handleUpload}>NEW DOC</CyberButton>
                    </div>
                </div>

                {/* DYNAMIC TABS */}
                <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={clsx(
                                "px-4 py-1.5 rounded text-xs font-bold tracking-wider whitespace-nowrap transition-all border",
                                activeTab === cat
                                    ? "bg-cyber-blue text-black border-cyber-blue shadow-[0_0_10px_rgba(0,212,255,0.4)]"
                                    : "bg-transparent text-white-dim border-transparent hover:border-white-line hover:text-white-soft"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </GlassCard>

            {/* DOCUMENT GRID */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-10">
                <AnimatePresence mode='popLayout'>
                    {filteredDocs.map((doc) => (
                        <motion.div
                            key={doc.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            layout
                            className="relative group file-card-container"
                        >
                            <FileCard
                                name={doc.name}
                                type={doc.type}
                                size={doc.size}
                                date={doc.date}
                                uploadedBy={doc.uploadedBy}
                                urgency={doc.urgency}
                            />

                            {/* Hover Overlay with Delete Action */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl backdrop-blur-sm z-10">
                                <button
                                    onClick={(e) => handleDelete(e, doc.id)}
                                    className="p-3 bg-brand-danger/20 border border-brand-danger text-brand-danger rounded-full hover:bg-brand-danger hover:text-black hover:scale-110 transition-all shadow-[0_0_20px_rgba(255,0,0,0.4)]"
                                    title="EJECT TO VOID"
                                >
                                    <Trash2 size={24} />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                    {/* Add New Placeholder */}
                    <motion.div layout onClick={handleUpload}>
                        <div className="h-full min-h-[140px] border-2 border-dashed border-white-line rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-cyber-blue hover:bg-cyber-blue/5 transition-colors group">
                            <Plus size={32} className="text-white-dim group-hover:text-cyber-blue transition-colors" />
                            <p className="text-xs font-bold text-white-dim mt-2 group-hover:text-cyber-blue">DRAG & DROP</p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default DocumentsVault;
