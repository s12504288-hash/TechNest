import { LoaderCircle, WifiOff } from "lucide-react";
import { useLocation, matchPath } from "react-router-dom";

const ProductLoadGate = ({ loading, error, retry, children }) => {

    const { pathname } = useLocation();

const productPages = [
    "/",
    "/all-products",
    "/smartphones",
    "/categories",
    "/iPad-accessories",
    "/product/:id"
];

    const isProductPage = productPages.some(path =>
        matchPath(path, pathname)
    );

    if (!isProductPage) {
        return children;
    }

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
                <LoaderCircle className="w-10 h-10 animate-spin text-gray-500" />

                <h2 className="text-xl font-semibold">
                    Loading products...
                </h2>

                <p className="text-gray-500 text-sm">
                    Please wait a moment.
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">

                <WifiOff className="w-12 h-12 text-gray-400" />

                <h2 className="text-2xl font-bold">
                    Unable to load products
                </h2>

                <p className="text-gray-500 text-sm">
                    Please check your connection and try again.
                </p>

                <button
                    type="button"
                    onClick={retry}
                    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return children;
};

export default ProductLoadGate;