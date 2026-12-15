import { useState } from "react";
import type { FormEvent } from "react";
import { ShoppingBag } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";

interface AuthProps {
    onLogin: (
        email: string,
        password: string,
        rememberMe: boolean
    ) => Promise<void>;

    onSignUp: (
        name: string,
        email: string,
        password: string
    ) => Promise<void>;

    isAuthenticated: boolean;
}

const Auth = ({
    onLogin,
    onSignUp,
    isAuthenticated
}: AuthProps) => {

    const location = useLocation();

    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const inputStyle =
        "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-black";

    const switchMode = (login: boolean) => {
        setIsLogin(login);
        setError("");
        setPassword("");
        setConfirmPassword("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {

        event.preventDefault();
        setError("");

        if (!isLogin && name.trim() === "") {
            setError("Please enter your full name.");
            return;
        }

        if (!isLogin && password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (!isLogin && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                await onLogin(email.trim(), password, rememberMe);
            } else {
                await onSignUp(name.trim(), email.trim(), password);
            }
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (isAuthenticated && !loading && !error) {

        const from = location.state?.from;

        const destination =
            from === "/checkout" || from === "/my-account"
                ? from
                : "/all-products";

        return <Navigate to={destination} replace />;
    }

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm">

                <div className="text-center mb-8">

                    <div className="bg-black text-white size-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <ShoppingBag size={28} />
                    </div>

                    <p className="text-sm font-semibold mb-3">
                        TechNest
                    </p>

                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {isLogin ? "Welcome back" : "Create your account"}
                    </h1>

                    <p className="text-sm text-gray-500">
                        {isLogin
                            ? "Sign in to your TechNest account."
                            : "Join the TechNest experience."}
                    </p>

                </div>

                <div className="flex bg-gray-100 rounded-xl p-1 mb-6">

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => switchMode(true)}
                        className={`flex-1 py-2 rounded-lg text-sm cursor-pointer ${isLogin ? "bg-white font-semibold shadow-sm" : "text-gray-500"
                            }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => switchMode(false)}
                        className={`flex-1 py-2 rounded-lg text-sm cursor-pointer ${!isLogin ? "bg-white font-semibold shadow-sm" : "text-gray-500"
                            }`}
                    >
                        Sign Up
                    </button>

                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {!isLogin && (
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                Full Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className={inputStyle}
                                autoComplete="name"
                                required
                            />
                        </div>
                    )}

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className={inputStyle}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className={inputStyle}
                            autoComplete={isLogin ? "current-password" : "new-password"}
                            required
                        />
                    </div>

                    {!isLogin && (
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                                Confirm Password
                            </label>

                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                className={inputStyle}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                    )}

                    {isLogin && (
                        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">

                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={e => setRememberMe(e.target.checked)}
                                className="accent-black"
                            />

                            Remember me

                        </label>
                    )}

                    {error && (
                        <p role="alert" className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-black text-white rounded-xl py-3 font-medium hover:bg-gray-800 cursor-pointer disabled:opacity-50 transition-colors"
                    >
                        {loading
                            ? "Please wait..."
                            : isLogin ? "Sign In" : "Create Account"}
                    </button>

                </form>

                <div className="border-t border-gray-200 mt-6 pt-6 text-center text-sm">

                    <span className="text-gray-500">
                        {isLogin
                            ? "Don't have an account?"
                            : "Already have an account?"}
                    </span>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => switchMode(!isLogin)}
                        className="ml-2 font-semibold underline cursor-pointer"
                    >
                        {isLogin ? "Sign Up" : "Sign In"}
                    </button>

                </div>

            </div>

        </main>
    );
};

export default Auth;