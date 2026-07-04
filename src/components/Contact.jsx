import { useState } from "react";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = () => {
        if (!form.name || !form.email || !form.message) return;
        setSent(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 3000);
    };

    const inputClass = "w-full bg-dark-3 border border-green/20 px-4 py-3 font-mono text-sm text-text placeholder-text-dim/40 outline-none focus:border-green/60 transition-colors";

    return (
        <section id="contact" className="py-28 px-[5%] bg-dark">
            <div className="max-w-4xl mx-auto">

                {/* Section title */}
                <div className="flex items-center gap-4 mb-16">
                    <span className="font-mono text-green text-sm">04.</span>
                    <h2 className="font-mono text-2xl text-text font-medium">contact</h2>
                    <div className="flex-1 h-px bg-green/10 max-w-xs" />
                </div>

                <div className="grid md:grid-cols-2 gap-16">

                    {/* Info */}
                    <div>
                        <p className="font-mono text-text-dim text-sm leading-relaxed mb-8">
                            <span className="text-green">{"// "}</span>
                            I'm currently available for freelance work.
                            If you have a project that you want to get started
                            or think you need my help with something, then
                            get in touch.
                        </p>

                        <div className="space-y-4">
                            {[
                                { label: "email", value: "muhammadziyoalijonov0@gmail.com" },
                                { label: "location", value: "Andijon, Uzbekistan" },
                                { label: "fiverr", value: "@zyrk_frontend" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 border border-green/10 p-4 bg-dark-3">
                                    <span className="font-mono text-xs text-green mt-0.5">{item.label}:</span>
                                    <span className="font-mono text-xs text-text-dim">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="border border-green/20 p-8 bg-dark-3 relative">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green" />

                        <div className="font-mono text-xs text-text-dim mb-6">
                            <span className="text-green">$</span> send_message.sh
                        </div>

                        {sent ? (
                            <div className="text-center py-8">
                                <div className="font-mono text-green text-lg mb-2">✓ Message sent!</div>
                                <p className="font-mono text-xs text-text-dim">I'll get back to you soon.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <label className="block font-mono text-[10px] text-green mb-2 tracking-widest uppercase">name</label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className="block font-mono text-[10px] text-green mb-2 tracking-widest uppercase">email</label>
                                    <input
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className="block font-mono text-[10px] text-green mb-2 tracking-widest uppercase">message</label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Hi, I'd like to hire you..."
                                        rows={4}
                                        className={inputClass + " resize-none"}
                                    />
                                </div>
                                <button
                                    onClick={handleSubmit}
                                    className="w-full font-mono text-xs text-dark bg-green py-3 hover:bg-green-dim transition-colors"
                                >
                                    send_message()
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
}