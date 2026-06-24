import {useContext} from "react";
import ThemeContext from "../../context/themeContext";

function LanguageText(){
    const {language,setLanguage} = useContext(ThemeContext);
   const message = (language === 'en'
    ? 'Hello'
    : 'Привет'

   ) 

return(
    <div>
        <p> {message}</p>


    </div>
);
}

export default LanguageText;