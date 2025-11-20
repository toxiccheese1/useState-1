 
import { setSelectionRange } from "@testing-library/user-event/dist/utils";
import { useState } from "react"; 

 

const Text = () => { 

    const[message, setMessage] = useState();
    const[licznik, setLicznik] = useState(true);
    const zmiana = () =>
    {
        setLicznik(!licznik);
        if(licznik)
        {
            setMessage("Witaj świecie!");
        }
        else
        {
            setMessage("Hello, world");
        }
    }
    return(
        <div>
            <p>{message}</p>
            <button onClick = {() => zmiana()}>
                Zmień wiadomość
            </button>
        </div>
    );

}; 
export default Text; 