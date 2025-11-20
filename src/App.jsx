import React from "react";
import Ksiazka from "./Ksiazka";
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import Owoce from './components/zad1.jsx';
import Text from './components/zad3.jsx';
import Counter from './components/zad4.jsx';
import LightSwitch from "./components/zad6.jsx";

const tekst = 'dodaj książkę';
const placeholder = 'podaj tytuł...';
const szerokosc = 50;
function teraz()
{
    return Date(Date.now()).toString();
}

const App = () => {
        return(
            <div className="container mt-4"> 

                <h1>Lista elementów</h1> 

                <Owoce /> 

            </div> 
        );
                            
};
export default App;