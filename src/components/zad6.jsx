 
import { setSelectionRange } from "@testing-library/user-event/dist/utils";
import { useState } from "react"; 

 

const LightSwitch = () => { 
    const[Licznik, setLicznik] = useState(false);
    const[Light, setLight] = useState();

    const zmiana = () =>
    {
        setLicznik(!Licznik);
        if(Licznik)
        {
            setLight("Światło włączone");
        }
        else{
            setLight("Światło wyłączone");
        }
    }
    return(
        <div>
            <button onClick = {() => zmiana(Licznik)}
            
            className={Licznik ? "light-active":"light-not-active"}
            > 
            </button>
            <p>{Light}</p>
        </div>
    );

}; 
export default LightSwitch; 