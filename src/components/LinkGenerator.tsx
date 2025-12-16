import { useState } from 'react';
import { Copy, Share2, Download, Smartphone, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';

export function LinkGenerator() {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [formData, setFormData] = useState({
        item: '',
        price: '',
        description: ''
    });
    const [generatedLink, setGeneratedLink] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);

        // Simulate API delay
        setTimeout(() => {
            const mockId = Math.random().toString(36).substring(7);
            setGeneratedLink(`swiftline.com/pay/${mockId}`);
            setStep('success');
            setIsGenerating(false);
        }, 1500);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedLink);
        alert('Link copied to clipboard!');
    };

    const shareToWhatsApp = () => {
        const text = `Pay securely for ${formData.item} using SWIFTLINE Escrow: ${generatedLink}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-black text-gray-900 mb-2">Create Payment Link</h2>
                <p className="text-gray-500">Turn any product into a secure checkout link for social media.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                {step === 'form' ? (
                    <div className="p-8">
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">What are you selling?</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Nike Air Force 1 - Size 42"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition font-medium"
                                    value={formData.item}
                                    onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Price (KES)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">KES</span>
                                    <input
                                        type="number"
                                        required
                                        placeholder="0.00"
                                        className="w-full pl-14 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition font-bold text-lg"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Description / Condition (Optional)</label>
                                <textarea
                                    rows={3}
                                    placeholder="e.g. Brand new in box. No returns."
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10 transition resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isGenerating}
                                className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-gray-900/20 transition transform hover:scale-[1.02] flex items-center justify-center gap-2"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Generating Secure Link...
                                    </>
                                ) : (
                                    <>
                                        Generate Link
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="p-8 animate-in fade-in zoom-in duration-300">
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Visual Card Preview */}
                            <div className="flex-1 bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl text-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                                <div className="relative z-10 flex flex-col h-full justify-between min-h-[400px]">
                                    <div>
                                        <div className="flex items-center gap-2 mb-6">
                                            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                                <CheckCircle className="text-white" size={20} />
                                            </div>
                                            <span className="font-black tracking-wider">SWIFTLINE</span>
                                        </div>

                                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-4 border border-white/10">
                                            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Selling</p>
                                            <h3 className="text-xl font-bold leading-tight">{formData.item}</h3>
                                        </div>

                                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                                            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Price</p>
                                            <p className="text-3xl font-black text-green-400">KES {Number(formData.price).toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <div className="mt-8 text-center bg-white p-4 rounded-xl">
                                        <div className="w-full aspect-square bg-gray-900 rounded-lg mb-2 flex items-center justify-center">
                                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(generatedLink)}`} alt="QR Code" className="w-[80%] h-[80%] opacity-90" />
                                        </div>
                                        <p className="text-gray-900 font-bold text-sm">Scan to Pay Securely</p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex-1 flex flex-col justify-center gap-4">
                                <div className="text-center mb-6 md:text-left">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Link Created! </h3>
                                    <p className="text-gray-500">Share this card on your story or send the link directly.</p>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center justify-between mb-2 group cursor-pointer hover:bg-white transition" onClick={copyToClipboard}>
                                    <div className="overflow-hidden">
                                        <p className="text-xs text-gray-500 mb-1">Payment Link</p>
                                        <code className="text-green-700 font-mono font-bold text-sm truncate block">{generatedLink}</code>
                                    </div>
                                    <button className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition">
                                        <Copy size={20} />
                                    </button>
                                </div>

                                <button
                                    onClick={() => alert('Image downloaded! (Simulated)')}
                                    className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                                >
                                    <Download size={20} />
                                    Download Card Image
                                </button>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={shareToWhatsApp}
                                        className="py-3 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#128C7E] transition flex items-center justify-center gap-2"
                                    >
                                        <Smartphone size={18} />
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={() => setStep('form')}
                                        className="py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-gray-200 transition"
                                    >
                                        New Link
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
