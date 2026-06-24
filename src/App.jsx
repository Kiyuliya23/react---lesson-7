import { useState } from 'react'
import './App.css'
import ThemeContext from './assets/context/themeContext';
import ThemeLanguage from './assets/components/language/themeLanguage';
import LanguageText from './assets/components/text/LanguageText';

function App() {
  const [language, setLanguage] = useState('ru');

  return (
    <ThemeContext.Provider value={{language,setLanguage}}>
      <div>
       <ThemeLanguage/>
       <LanguageText/>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
