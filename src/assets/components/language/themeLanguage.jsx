import { createContext, useContext, useState } from "react";
import ThemeContext from "../../context/themeContext";
import styles from './styles.module.css';



function ThemeLanguage(){
  const {language,setLanguage} = useContext(ThemeContext);
  
  const backgroundColor = (language === 'en'  
   ? 'LightBlue' 
   : 'LightGreen' );

  function toggleTheme(){
    setLanguage(language === 'en' ? 'ru' : 'en');
    
   }
    return(
      <div className={styles.languageContainer} >
        <p className={styles.message}>English language was chosen {language}</p>
        <button onClick={toggleTheme}style={{backgroundColor}}  className={styles.languageBtn}>Switch language </button>
      </div>
    );
}

export default ThemeLanguage;