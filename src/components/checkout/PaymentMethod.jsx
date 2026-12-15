const PaymentMethod = (props) => {
    return (
        <div className="bg-gray-50 rounded-3xl shadow-sm p-4 border border-gray-200">
            <h2 className="text-gray-900 font-bold text-xl mb-2">03 / Payment preference</h2>

            <div className="mb-2">
                <input
                    type="radio"
                    name="paymentMethod"
                    id="credit"
                    value="credit"
                    checked={props.formData.paymentMethod === "credit"}
                    onChange={props.handleFormChanges} />

                <label htmlFor="credit" className="m-2 text-sm md:text-lg">
                    Credit / Debit Card <span className="text-xs md:text-sm text-gray-500">(demo — no card details needed)</span>
                </label>
            </div>

            <div>
                <input
                    type="radio"
                    name="paymentMethod"
                    id="cash"
                    value="cash"
                    checked={props.formData.paymentMethod === "cash"}
                    onChange={props.handleFormChanges} />

                <label htmlFor="cash" className="m-2 text-sm md:text-lg">
                    Cash on Delivery <span className="text-xs md:text-sm text-gray-500">(demo)</span>
                </label>
            </div>
        </div>
    );
};

export default PaymentMethod;