import React, { useState } from 'react';
import { Store, Mail, ChevronRight } from 'lucide-react';
import { loginWithGoogle } from '../utils/firebaseFunctions'; // Import helper

const LoginScreen = ({ onLogin }) => {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="bg-slate-50 p-8 text-center border-b border-gray-100">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform -rotate-6">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">UniStore<span className="text-blue-600">2.0</span></h1>
          <p className="text-gray-500">Campus Marketplace & Night Canteen</p>
        </div>
        <div className="p-8">
            {/* GOOGLE LOGIN BUTTON */}
            <button 
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm mb-4"
            >
              {isLoading ? (
                <span className="animate-pulse">Connecting...</span>
              ) : (
                <>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" className="w-5 h-5"/>
                  Sign in with Google
                </>
              )}
            </button>
            
            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Demo Access</span></div>
            </div>

            {/* KEEPING THIS FOR DEMO/TESTING IF GOOGLE FAILS */}
             <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-xl transition-all" onClick={() => alert("Please use Google Sign In for full database features")}>
                Guest View
            </button>

        </div>
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500">
          By continuing, you agree to UniStore's Terms & Privacy Policy.
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;