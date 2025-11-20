 
import { setSelectionRange } from "@testing-library/user-event/dist/utils";
import { useState } from "react"; 

 

const Owoce = () => { 
    const items = ["Jabło", "Banan", "Gruszka"];
    const [selectedIndex, setSelectedIndex] = useState(-1);

    const select = i =>{
        if(i === selectedIndex)
        {
           setSelectedIndex(-1); 
        }
        else{
            setSelectedIndex(i);
        }

    }
    return(
        <ul>
            {items.map((item,index)=>(
                <li
                    key={index}
                    onClick={() => select(index)}
                    className={selectedIndex === index ? "active" : ""}
                >
                    {item}
                </li>
            ))}
        </ul>
    );

}; 
export default Owoce; 