import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle(){
        const {theme , toggletheme} = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggletheme}>Toggle theme</button>
    </div>
  );
}