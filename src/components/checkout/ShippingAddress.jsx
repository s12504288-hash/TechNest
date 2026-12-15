const ShippingAddress = (props) => {
    return (
        <section className="bg-gray-50 rounded-3xl shadow-sm p-4 border border-gray-200">
            <h2 className="text-gray-900 font-bold text-xl">02 / Shipping address</h2>

            <div className="flex flex-col">
                {props.addresses.length > 0 && (
                    <div className="flex flex-col gap-2 my-4">
                        <label htmlFor="savedAddress" className="text-lg">Saved addresses</label>
                        <select
                            id="savedAddress"
                            value={props.formData.savedAddressId}
                            onChange={e => props.handleSelectAddress(e.target.value)}
                            className="text-sm py-3 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md">
                            <option value="" disabled>Select a saved address</option>

                            {props.addresses.map(address => (
                                <option key={address.id} value={address.id}>
                                    {address.label} - {address.city}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <label htmlFor="streetAddress" className="text-lg">Street address</label>
                <input
                    id="streetAddress"
                    type="text"
                    placeholder="Enter street address"
                    name="streetAddress"
                    value={props.formData.streetAddress}
                    onChange={props.handleFormChanges}
                    required
                    className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md" />

                <div className="flex flex-col md:flex-row gap-4 mt-4">
                    <div className="flex-1">
                        <label htmlFor="city" className="text-lg">City</label>
                        <input
                            id="city"
                            type="text"
                            placeholder="Enter city"
                            name="city"
                            value={props.formData.city}
                            onChange={props.handleFormChanges}
                            required
                            className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md w-full" />
                    </div>

                    <div className="flex-1">
                        <label htmlFor="country" className="text-lg">Country</label>
                        <input
                            id="country"
                            type="text"
                            placeholder="Enter country"
                            name="country"
                            value={props.formData.country}
                            onChange={props.handleFormChanges}
                            required
                            className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md w-full" />
                    </div>
                </div>

                <label htmlFor="deliveryMethod" className="text-lg mt-4">Delivery method</label>
                <select
                    id="deliveryMethod"
                    name="deliveryMethod"
                    value={props.formData.deliveryMethod}
                    onChange={props.handleFormChanges}
                    className="text-sm py-3 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md">
                    <option value="standard">Standard Delivery</option>
                    <option value="express">Express Delivery</option>
                </select>

                <p className="text-xs text-gray-500 mt-2">Standard: 3–5 days · Express: 1–2 days (+$15)</p>
            </div>
        </section>
    );
};

export default ShippingAddress;