import { createContext , useContext , useState } from "react";

const ThemeContext = createContext(null);

export function  ThemeProvider({children}){
    const [theme , setTheme] = useState("light")

    const toggletheme = () =>{
        setTheme((current)=>(current === "light" ? "dark" : "light"))
    }
    const value = {theme , toggletheme}
    return(
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    )
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme must be called inside a <ThemeProvider>");
  }

  return context;
}