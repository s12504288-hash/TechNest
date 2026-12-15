import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowDown, ArrowRight, CheckCircle, Headphones, PackageCheck, ShieldCheck, Send, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
    {
        icon: ShoppingBag,
        title: "Thoughtfully selected",
        description: "Explore a curated collection of Apple devices and accessories for work, study and everyday life."
    },
    {
        icon: ShieldCheck,
        title: "Shop with clarity",
        description: "Compare specifications, discover product details and find the right device for your needs."
    },
    {
        icon: PackageCheck,
        title: "A simpler experience",
        description: "From browsing to checkout, every step is designed to make shopping easier."
    }
];

const inputStyle = "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-gray-900";

const AboutContact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSubmitted(false);

        if (!name.trim() || !email.trim() || !subject || !message.trim()) {
            setError("Please complete all required fields.");
            return;
        }

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-white px-4 py-8 text-gray-900 md:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">
                <section className="grid items-center gap-8 rounded-3xl bg-[#F5F5F7] px-6 py-12 md:px-12 md:py-16 lg:grid-cols-2">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-500">About TechNest</p>
                        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Technology for the way you live.</h1>
                        <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-600 md:text-base">Apple. Thoughtfully selected. Exceptional by design. Discover technology that fits your everyday life, with a simple and convenient shopping experience.</p>
                        <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800">
                            Get in touch <ArrowDown size={16} />
                        </a>
                    </div>
                    <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-8 text-center md:min-h-72">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-black text-white">
                            <ShoppingBag size={38} strokeWidth={1.5} />
                        </div>
                        <p className="text-3xl font-bold tracking-tight">TechNest</p>
                        <p className="max-w-xs text-sm leading-relaxed text-gray-500">Your next upgrade starts here.</p>
                    </div>
                </section>

                <section className="py-12 md:py-16">
                    <div className="mx-auto mb-9 max-w-2xl text-center">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Who we are</p>
                        <h2 className="text-2xl font-bold tracking-tight md:text-4xl">A better way to explore Apple.</h2>
                        <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">TechNest is a student-built electronics store concept. Our goal is to make discovering, comparing and choosing Apple products feel straightforward, organized and enjoyable.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {features.map(({ icon: Icon, title, description }) => (
                            <article key={title} className="rounded-2xl border border-gray-200 bg-white p-6">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                                    <Icon size={25} strokeWidth={1.6} />
                                </div>
                                <h3 className="text-lg font-semibold">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="contact" className="scroll-mt-28 rounded-3xl border border-gray-200 bg-[#F5F5F7] p-5 md:p-9 lg:p-12">
                    <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">Contact us</p>
                            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How can we help?</h2>
                            <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">Have a question about products, orders or your account? Explore the contact form or return to the store.</p>
                            <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5">
                                <Headphones size={26} strokeWidth={1.6} />
                                <h3 className="mt-3 font-semibold">Customer support</h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">Product information, order questions and account assistance.</p>
                                <p className="mt-3 text-xs leading-relaxed text-gray-500">This is a university project demo. No live support inbox is connected.</p>
                            </div>
                            <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                                Back to home <ArrowRight size={16} />
                            </Link>
                        </div>

                        <form onSubmit={handleSubmit} className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 md:p-7">
                            <h3 className="text-xl font-bold">Contact form</h3>
                            <p className="mb-6 mt-2 text-sm text-gray-500">Please use sample information only. This form demonstrates validation and does not send messages.</p>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="min-w-0">
                                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Full name</label>
                                    <input id="contact-name" value={name} onChange={event => setName(event.target.value)} className={inputStyle} type="text" placeholder="Test User" maxLength={80} required />
                                </div>
                                <div className="min-w-0">
                                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email address</label>
                                    <input id="contact-email" value={email} onChange={event => setEmail(event.target.value)} className={inputStyle} type="email" placeholder="demo@example.com" maxLength={120} required />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">Subject</label>
                                <select id="contact-subject" value={subject} onChange={event => setSubject(event.target.value)} className={inputStyle} required>
                                    <option value="">Select a topic</option>
                                    <option value="products">Product information</option>
                                    <option value="orders">Order question</option>
                                    <option value="account">Account assistance</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="mt-4">
                                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message</label>
                                <textarea id="contact-message" value={message} onChange={event => setMessage(event.target.value)} className={`${inputStyle} resize-y`} rows={5} maxLength={1000} placeholder="Enter your sample message..." required />
                            </div>
                            {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
                            {submitted && (
                                <div role="status" className="mt-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                                    <CheckCircle size={19} className="shrink-0" />
                                    Demo completed successfully. No message was sent.
                                </div>
                            )}
                            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800">
                                Submit demo message <Send size={16} />
                            </button>
                        </form>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default AboutContact;
