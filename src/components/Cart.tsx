'use client';

import React from 'react';
import { useCart } from '@/lib/context/CartContext';
import { X, Trash2, ArrowRight, CreditCard, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, total, isOpen, setIsOpen } = useCart();

    // Prevent scrolling when cart is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[2000]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#0f172a] border-l border-white/10 shadow-2xl z-[2001] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-[#0f172a]/95 backdrop-blur">
                            <h2 className="text-2xl font-black uppercase tracking-tighter text-white flex items-center gap-3">
                                <ShoppingBag className="text-blue" />
                                MI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">ARQUITECTURA</span>
                            </h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-4">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                                        <CreditCard size={48} className="text-gray-500" />
                                    </div>
                                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Tu selección está vacía</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        key={item.id}
                                        className="bg-[#1e293b]/50 border border-white/5 rounded-xl p-4 flex items-center justify-between group hover:border-blue/30 transition-all shadow-lg"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded bg-blue/10 flex items-center justify-center text-blue font-bold">
                                                {item.title.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-white text-sm uppercase tracking-tight">{item.title}</h3>
                                                <p className="text-xs text-gray-400 font-mono mt-1">${item.price.toFixed(2)} USD</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-8 bg-[#020617] border-t border-white/5 space-y-6">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Total Estimado</span>
                                <span className="text-4xl font-black text-white tracking-tighter">
                                    ${total.toFixed(0)}<span className="text-lg text-gray-500 font-medium">.00</span>
                                </span>
                            </div>

                            <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                                * Los precios son referenciales. Se requiere confirmación de alcance técnico.
                            </p>

                            <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-black uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                                Proceder al Pago <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
