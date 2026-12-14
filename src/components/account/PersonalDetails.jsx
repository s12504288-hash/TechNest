import toast from "react-hot-toast";
import useForm from "../../hooks/useForm";

const PersonalDetails = (props) => {
    const { formData, handleFormChanges } = useForm({ ...props.user });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.name.trim() === "" || formData.email.trim() === "") {
            toast.error("Please fill in all fields");
            return;
        }

        props.setUser({
            name: formData.name.trim(),
            email: formData.email.trim()
        });

        toast.success("Personal details updated successfully!");
    };

    return (
        <section className="bg-gray-50 p-5 flex flex-col gap-3 rounded-xl border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold">Personal Details</h2>
            <p className="text-sm md:text-lg text-gray-500">Manage and update your personal information.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label htmlFor="fullName" className="text-lg md:text-xl text-gray-900">Full Name</label>
                <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChanges}
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />

                <label htmlFor="email" className="text-lg md:text-xl text-gray-900 mt-3">Email Address</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChanges}
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />

                <button
                    type="submit"
                    className="bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                    Save changes
                </button>
            </form>
        </section>
    );
};

export default PersonalDetails;