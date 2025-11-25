import React, { useState } from 'react';
import { Store } from 'lucide-react';
import { loginWithGoogle } from '../utils/firebaseFunctions';

const LoginScreen = ({ onLogin, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const user = await loginWithGoogle();
      onLogin(user);
    } catch (error) {
      alert("Login Failed: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-20">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-white/50">
        <div className="p-8 text-center border-b border-gray-100/50">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30 transform -rotate-6">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500">Uni</span>Store
          </h1>
          <p className="text-gray-500 font-medium">Verify your student status</p>
        </div>
        
        <div className="p-8">
            <button 
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              {isLoading ? (
                <span className="animate-pulse">Connecting...</span>
              ) : (
                <>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" className="w-5 h-5"/>
                  Continue with Google
                </>
              )}
            </button>
            
            <button onClick={onBack} className="w-full mt-4 text-sm text-gray-400 hover:text-gray-600 font-medium">
                ← Back to Home
            </button>
        </div>
        
        {/* Quirky Footer Updated */}
        <div className="bg-gray-50/80 p-4 text-center text-[10px] text-gray-400 uppercase tracking-wider font-bold">
          By continuing, you promise not to list your roommate's laptop for sale. 💻
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;