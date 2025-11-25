import React from 'react';
import { motion } from 'framer-motion';
import { Store, Moon, ArrowRight } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  return (
    // Changed to min-h-screen and allowed vertical scrolling
    <div className="min-h-screen w-full relative overflow-x-hidden font-sans">
      
      {/* FIXED Dynamic Backgrounds (Stays in place while you scroll) */}
      <div className="fixed inset-0 z-0 flex pointer-events-none">
          <div className="w-1/2 h-full bg-blue-50 relative overflow-hidden">
              <div className="scrolling-bg-wrapper bg-unistore-pattern !opacity-10 top-0 left-0 w-full h-full absolute"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/80 to-white/20 backdrop-blur-sm"></div>
          </div>
          <div className="w-1/2 h-full bg-slate-900 relative overflow-hidden">
              <div className="scrolling-bg-wrapper bg-nitebite-pattern !opacity-10 top-0 left-0 w-full h-full absolute"></div>
               <div className="absolute inset-0 bg-gradient-to-tl from-indigo-950/80 to-slate-900/50 backdrop-blur-sm"></div>
          </div>
      </div>

      {/* Scrollable Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        <div className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 py-12 md:gap-12 max-w-6xl mx-auto w-full">
            
            {/* Left Side - UniStore */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
                className="flex-1 flex flex-col justify-center p-6 md:p-12 text-center md:text-left md:items-start"
            >
                <div className="p-4 bg-white rounded-2xl shadow-lg shadow-blue-200/50 mb-6 inline-block mx-auto md:mx-0">
                    <Store className="w-10 h-10 md:w-12 md:h-12 text-blue-600" />
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Campus <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Marketplace.</span>
                </h1>
                <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-md mx-auto md:mx-0">
                    Buy, sell, and swap textbooks, gadgets, and gear with students on your campus. Declutter your dorm and find hidden gems.
                </p>
            </motion.div>

            {/* Divider Visual (Desktop) */}
            <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="hidden md:block w-px h-64 bg-gradient-to-b from-blue-200 via-gray-300 to-indigo-900/50"></motion.div>

            {/* Right Side - NiteBite */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
                className="flex-1 flex flex-col justify-center p-6 md:p-12 text-center md:text-right md:items-end mt-8 md:mt-0"
            >
                <div className="p-4 bg-slate-800 rounded-2xl shadow-lg shadow-indigo-500/30 mb-6 inline-block mx-auto md:mx-0">
                    <Moon className="w-10 h-10 md:w-12 md:h-12 text-indigo-400" />
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                    Late Night <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Cravings.</span>
                </h1>
                <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed max-w-md ml-auto mx-auto md:mx-0">
                    Hungry after hours? Find student chefs cooking fresh hotpot meals and snacks right inside your hostel.
                </p>
            </motion.div>
        </div>

        {/* CTA Footer */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
            className="pb-20 md:pb-24 text-center px-4"
        >
            <p className="text-gray-500 dark:text-slate-400 mb-4 font-medium text-sm md:text-base">Two modes, one university app.</p>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGetStarted}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white text-lg font-bold rounded-full overflow-hidden shadow-2xl hover:shadow-blue-900/50 transition-all z-30"
            >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-80 group-hover:opacity-100 transition-opacity"></span>
                <span className="relative flex items-center gap-2">Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/></span>
            </motion.button>
        </motion.div>

      </div>

      {/* Branding Watermark - Fixed to viewport, behind content */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ delay: 1.2, duration: 1 }}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-10 z-0 pointer-events-none select-none opacity-60"
      >
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Uni</span>
            <span className="text-white/90 drop-shadow-sm">Store</span>
        </h2>
      </motion.div>

    </div>
  );
};

export default LandingPage;