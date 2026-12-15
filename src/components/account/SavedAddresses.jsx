import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import useForm from "../../hooks/useForm";

const EmptyState = (props) => {
    return (
        <div className="bg-white p-5 flex flex-col items-center gap-5 rounded-xl border border-gray-100 text-center">
            <MapPin size={60} className="text-gray-400" />
            <h3 className="text-2xl md:text-3xl">No saved addresses</h3>
            <p className="text-sm md:text-lg text-gray-500">Add a shipping address to make your future purchases easier.</p>

            <button
                onClick={props.onAdd}
                className="flex items-center justify-center gap-3 bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors"
            >
                Add new address <Plus size={18} />
            </button>
        </div>
    );
};

const AddressForm = (props) => {
    const { formData, handleFormChanges } = useForm(
        props.editingAddress !== null
            ? props.editingAddress
            : {
                label: "",
                fullName: "",
                phone: "",
                streetAddress: "",
                city: "",
                country: ""
            }
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            formData.label.trim() === "" ||
            formData.fullName.trim() === "" ||
            formData.phone.trim() === "" ||
            formData.streetAddress.trim() === "" ||
            formData.city.trim() === "" ||
            formData.country.trim() === ""
        ) {
            toast.error("Please fill all fields");
            return;
        }

        const newAddress = {
            ...formData,
            id: props.editingAddress !== null
                ? props.editingAddress.id
                : Date.now()
        };

        props.onSave(newAddress);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
                <label htmlFor="label" className="text-lg md:text-xl text-gray-900">Address label</label>
                <input
                    id="label"
                    name="label"
                    type="text"
                    placeholder="e.g. Home, Work"
                    value={formData.label}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="text-lg md:text-xl text-gray-900">Full name</label>
                <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="phone" className="text-lg md:text-xl text-gray-900">Phone number</label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="streetAddress" className="text-lg md:text-xl text-gray-900">Street address</label>
                <input
                    id="streetAddress"
                    name="streetAddress"
                    type="text"
                    placeholder="Enter your street address"
                    value={formData.streetAddress}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="city" className="text-lg md:text-xl text-gray-900">City</label>
                <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="country" className="text-lg md:text-xl text-gray-900">Country</label>
                <input
                    id="country"
                    name="country"
                    type="text"
                    placeholder="Enter your country"
                    value={formData.country}
                    onChange={handleFormChanges}
                    required
                    className="text-sm p-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-200 rounded-lg" />
            </div>

            <div className="flex flex-col lg:flex-row gap-3 mt-4">
                <button
                    type="submit"
                    className="bg-black text-white py-3 px-8 w-full text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                    Save address
                </button>

                <button
                    type="button"
                    onClick={props.onCancel}
                    className="bg-white text-black py-3 px-8 w-full text-sm md:text-lg rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                    Cancel
                </button>
            </div>
        </form>
    );
};

const AddressCard = ({ address, onDelete, onEdit }) => {
    return (
        <article className="bg-white p-3 md:p-5 flex flex-col gap-3 rounded-xl border border-gray-100">
            <div className="flex gap-4 items-center">
                <div className="bg-gray-100 size-12 md:size-20 shrink-0 flex items-center justify-center rounded-xl">
                    <MapPin className="size-7 md:size-10" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold">{address.label}</h3>
            </div>

            <p className="text-lg md:text-xl font-bold">{address.fullName}</p>

            <div className="text-sm md:text-lg font-semibold text-gray-500">
                <p>{address.streetAddress}</p>
                <p>{address.city}, {address.country}</p>
                <p>{address.phone}</p>
            </div>

            <hr className="border-t border-gray-200" />

            <div className="flex gap-2 mt-2">
                <button
                    onClick={() => onEdit(address)}
                    className="flex items-center justify-center gap-2 bg-white text-black py-3 px-3 md:px-8 w-full text-sm md:text-lg rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                    Edit <Pencil size={18} />
                </button>

                <button
                    onClick={() => onDelete(address.id)}
                    className="flex items-center justify-center gap-2 bg-white text-black py-3 px-3 md:px-8 w-full text-sm md:text-lg rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                    Delete <Trash2 size={18} />
                </button>
            </div>
        </article>
    );
};

const SavedAddresses = (props) => {
    const [showForm, setShowForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);

    const handleSave = (address) => {
        if (editingAddress !== null) {
            props.modifyAddress(editingAddress.id, address);
            toast.success("Address updated successfully!");
        } else {
            props.addAddress(address);
            toast.success("Address saved successfully!");
        }

        setEditingAddress(null);
        setShowForm(false);
    };

    const handleEdit = (address) => {
        setEditingAddress(address);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingAddress(null);
    };

    return (
        <section className="bg-gray-50 p-3 md:p-5 flex flex-col gap-3 rounded-xl border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold">Saved Addresses</h2>
            <p className="text-sm md:text-lg text-gray-500">Manage your saved shipping addresses.</p>

            {props.addresses.length > 0 && !showForm && (
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center justify-center self-end gap-3 w-full md:w-auto bg-black text-white py-3 px-8 text-sm md:text-lg rounded-lg cursor-pointer hover:bg-gray-800 transition-colors">
                    Add new address <Plus size={18} />
                </button>
            )}

            {showForm ? (
                <AddressForm
                    onSave={handleSave}
                    onCancel={handleCancel}
                    editingAddress={editingAddress} />
            ) : props.addresses.length === 0 ? (
                <EmptyState onAdd={() => setShowForm(true)} />
            ) : (
                props.addresses.map(address => (
                    <AddressCard
                        key={address.id}
                        address={address}
                        onDelete={props.deleteAddress}
                        onEdit={handleEdit} />
                ))
            )}
        </section>
    );
};

export default SavedAddresses;