import { useEffect } from "react";

const Test = () => {
    useEffect(() => {
        console.log("running...");

        return () => {
            console.log("Unmount");
        };
    }, []);

    return <div>Test</div>;
};

export default Test;
