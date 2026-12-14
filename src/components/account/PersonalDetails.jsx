import { useState } from "react";
import useForm from "../../hooks/useForm";
import toast from "react-hot-toast";

const PersonalDetails = (props) => {

    const { formData, handleFormChanges } = useForm({
        ...props.user
    });

    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.name.trim() === "") {
            toast.error("Please enter your full name");
            return;
        }

        setSaving(true);

        try {

            await props.onUpdateName(formData.name);

            toast.success("Personal details updated successfully!");

        } catch {

            toast.error("Unable to update personal details.");

        } finally {

            setSaving(false);

        }
    };

    return (
        <div className="bg-gray-50 p-5 flex flex-col gap-3 rounded-xl border border-gray-200">

            <h2 className="text-2xl md:text-3xl font-bold">
                Personal Details
            </h2>

            <p className="text-sm md:text-lg text-gray-500">
                Manage and update your personal information.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <label
                    htmlFor="fullName"
                    className="text-lg md:text-xl text-gray-900"
                >
                    Full Name
                </label>

                <input
                    id="fullName"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleFormChanges}
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg"
                    required
                />

                <label
                    htmlFor="email"
                    className="text-lg md:text-xl text-gray-900 mt-3"
                >
                    Email Address
                </label>

                <input
                    id="email"
                    type="email"
                    value={props.user.email}
                    readOnly
                    className="text-sm p-3 border border-gray-200 rounded-lg bg-gray-100 text-gray-500"
                />

                <p className="text-xs text-gray-500">
                    Your email is linked to your sign-in account.
                </p>

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Save changes"}
                </button>

            </form>

        </div>
    );
};

export default PersonalDetails;