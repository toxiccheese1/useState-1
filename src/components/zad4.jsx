 
import { setSelectionRange } from "@testing-library/user-event/dist/utils";
import { useState } from "react"; 

 

const Counter = () => { 


    const [count, setCount] = useState(0);

    return ( 
        <div>
            <p>{count}</p>

            <button onClick={() => setCount(count+1)}>
                Aktualizuj stan
                </button>
        </div>

    ); 

}; 
export default Counter; 