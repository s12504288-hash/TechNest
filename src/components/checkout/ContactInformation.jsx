const ContactInformation = (props) => {
    return (
        <section className="bg-gray-50 rounded-3xl shadow-sm p-4 border border-gray-200">
            <h2 className="text-gray-900 font-bold text-xl">01 / Contact information</h2>

            <div className="flex flex-col">
                <label htmlFor="fullName" className="text-lg">Full name</label>
                <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    name="fullName"
                    value={props.formData.fullName}
                    onChange={props.handleFormChanges}
                    required
                    className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md" />

                <div className="flex flex-col md:flex-row gap-4 mt-4">
                    <div className="flex-1">
                        <label htmlFor="email" className="text-lg">Email address</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            name="email"
                            value={props.formData.email}
                            onChange={props.handleFormChanges}
                            required
                            className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md w-full" />
                    </div>

                    <div className="flex-1">
                        <label htmlFor="phoneNumber" className="text-lg">Phone number</label>
                        <input
                            id="phoneNumber"
                            type="tel"
                            placeholder="Enter phone number"
                            name="phone"
                            value={props.formData.phone}
                            onChange={props.handleFormChanges}
                            required
                            className="text-sm py-2 px-3 border focus:outline-none focus:ring-2 focus:ring-black border-gray-300 rounded-md w-full" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactInformation;