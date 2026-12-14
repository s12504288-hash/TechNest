import { useState } from "react";

const useForm = (initialValues) => {
    const [formData, setFormData] = useState(initialValues);

    const handleFormChanges = (e) => {
        setFormData(prevFormData => ({
            ...prevFormData,
            [e.target.name]: e.target.value
        }));
    };

    return { formData, setFormData, handleFormChanges };
};

export default useForm;