import { useState } from "react";

export const useForm = (initialValues) => {
    const [value, setValues] = useState(initialValues);

    return [value, (event) => setValues({ ...value, [event.target.name]: event.target.value })];
};

export default useForm;
