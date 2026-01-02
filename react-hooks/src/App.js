import { useState } from "react";
import useForm from "./useForm";
import Test from "./Test";

const App = () => {
    const [value, handleChange] = useForm({
        name: "",
        email: "",
    });

    const [showTest, setShowTest] = useState(true);

    return (
        <div>
            {showTest ? <Test /> : null}

            <button onClick={() => setShowTest(!showTest)}>Toggle</button>

            <form action="" autoComplete="off">
                <input type="text" name="name" value={value.name} onChange={handleChange} />
                <input type="email" name="email" value={value.email} onChange={handleChange} />
            </form>
        </div>
    );
};

export default App;
