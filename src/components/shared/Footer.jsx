import { Link } from "react-router-dom";


const Footer = () => {
    return (
        <footer className="bg-[#F5F5F7] border-t border-gray-200 px-4 md:px-6 lg:px-10 py-10">
            <div className="flex flex-col md:flex-row flex-wrap justify-between gap-8">
                <div className="flex flex-col gap-2 max-w-xs">
                    <h2 className="text-2xl font-bold text-gray-900">TechNest</h2>
                    <p className="text-sm text-gray-500">Apple. Thoughtfully selected. Exceptional by design.</p>
                </div>

                <div className="flex flex-col gap-2">
                    <h2 className="text-sm font-bold text-gray-900">Explore</h2>
                    <Link to="/" className="text-sm text-gray-500 hover:text-black transition-colors">Home</Link>
                    <Link to="/all-products" className="text-sm text-gray-500 hover:text-black transition-colors">All Products</Link>
                    <Link to="/compare-products" className="text-sm text-gray-500 hover:text-black transition-colors">Compare Products</Link>
                    <Link to="/about-contact" className="text-sm text-gray-500 hover:text-black transition-colors">About & Contact</Link>
                </div>

                <div className="flex flex-col gap-2">
                    <h2 className="text-sm font-bold text-gray-900">Shop Apple</h2>
                    <Link to="/smartphones" className="text-sm text-gray-500 hover:text-black transition-colors">iPhone</Link>
                    <Link to="/iPad-accessories" className="text-sm text-gray-500 hover:text-black transition-colors">iPad & Accessories</Link>

                </div>

                <div className="flex flex-col gap-2">
                    <h2 className="text-sm font-bold text-gray-900">Here to Help</h2>
                    <Link to="/my-account" className="text-sm text-gray-500 hover:text-black transition-colors">My Account</Link>
                    <Link to="/shopping-cart" className="text-sm text-gray-500 hover:text-black transition-colors">Shopping Bag</Link>
                    <Link to="/wishlist" className="text-sm text-gray-500 hover:text-black transition-colors">Wishlist</Link>

                </div>
            </div>

            <hr className="border-t border-gray-200 mt-6 pt-6"/>
                <p className="text-sm text-gray-500"> © 2026 TechNest. All rights reserved.</p>
            
        </footer>
    );
}
export default Footer;