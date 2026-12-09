import React, { useContext, useState } from "react";
import { CounterContext } from "../context/counterContext";

// Component GreatGrandChild
function GreatGrandChild(props) {
    const { count } = useContext(CounterContext);

    return (
        <div className="p-10 bg-amber-200">
            <p>Nilai count di GreatGrandChild dari GrandChild: {count}</p>
        </div>
    );
}

export default GreatGrandChild;