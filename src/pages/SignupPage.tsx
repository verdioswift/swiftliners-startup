import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle, ArrowRight, User, ShoppingBag } from 'lucide-react';

export function SignupPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState<'role' | 'details'>('role');
    const [role, setRole] = useState<'buyer' | 'seller' | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleRoleSelect = (selectedRole: 'buyer' | 'seller') => {
        setRole(selectedRole);
        setStep('details');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate signup
        setTimeout(() => {
            setIsLoading(false);
            navigate(role === 'seller' ? '/seller' : '/buyer');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Image */}
            <div className="hidden lg:flex w-1/2 bg-gray-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 to-black/90 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=2000"
                    alt="Growth"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-20 flex flex-col justify-center px-16 text-white h-full">
                    <div className="mb-6 inline-flex p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-fit">
                        <CheckCircle className="text-green-400 mr-2" />
                        <span className="font-bold">Trust by 10,000+ Users</span>
                    </div>
                    <h1 className="text-5xl font-black mb-6 leading-tight">Start Your Journey <br /> with Confidence.</h1>
                    <p className="text-xl text-gray-300 max-w-md leading-relaxed">
                        Whether you're buying kicks or selling electronics, we ensure every shilling is safe.
                    </p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="max-w-md w-full">
                    <div className="text-center lg:text-left mb-10">
                        <h2 className="text-3xl font-black text-gray-900 mb-2">Create Account 🚀</h2>
                        <p className="text-gray-500">Join SWIFTLINE today.</p>
                    </div>

                    {step === 'role' ? (
                        <div className="space-y-4 animate-in slide-in-from-right duration-300">
                            <p className="text-lg font-bold text-gray-900 mb-4">I want to...</p>

                            <button
                                onClick={() => handleRoleSelect('buyer')}
                                className="w-full p-6 rounded-2xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition text-left group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                                        <ShoppingBag size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 group-hover:text-green-700">Buy Safely</h3>
                                        <p className="text-sm text-gray-500">I want to shop without getting scammed.</p>
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => handleRoleSelect('seller')}
                                className="w-full p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition text-left group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                                        <User size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 group-hover:text-blue-700">Sell Securely</h3>
                                        <p className="text-sm text-gray-500">I want to build trust with customers.</p>
                                    </div>
                                </div>
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 animate-in slide-in-from-right duration-300">
                            <div className="flex items-center gap-2 mb-6">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${role === 'buyer' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                    {role === 'buyer' ? 'Buyer Account' : 'Seller Account'}
                                </span>
                                <button type="button" onClick={() => setStep('role')} className="text-xs text-gray-500 hover:underline">Change</button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                    <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                    <input type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition"
                                        value="password123"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full text-white font-bold py-4 rounded-xl transition transform hover:scale-[1.02] flex items-center justify-center gap-2 ${role === 'buyer' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {isLoading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Create Account <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    <div className="mt-8 text-center text-sm text-gray-500">
                        Already have an account?
                        <a href="/login" className="font-bold text-gray-900 hover:underline ml-1">Sign in here</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
