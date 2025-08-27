import { createContext,useContext,useState } from "react";
import { Appearance } from "react-native";

//Criação do Contexto
const ThemeContext = createContext()

//Hook para facilitar o acesso ao Contexto
export function useTheme(){
    return useContext(ThemeContext)
}

//Provider que irá envolver a aplicação
export function ThemeProvider({children}){
    //Ele detecta qual tema está no disposito (dark ou light)
    const colorScheme = Appearance.getColorScheme()

    //Cria o estado do tema inicial
    const[theme,setTheme] = useState(colorScheme || 'light')

    //Função que irá alterar o tema de forma manual
    const toggleTheme = ()=>{
        setTheme((prevTheme)=>(prevTheme==='light'?'dark':'light'))
    }

    //Configurar as cores que poderão ser utilizado no app
    const themeColors = {
        light:{
            background:'#fff',
            text:'#000',
            button:'#007',
            buttonText:'#fff'
        },
        dark:{
            background:'#121212',
            text:'#fff',
            button:'#bb86fc',
            buttonText:'#121212'
        }
    }

    return(
        <ThemeContext.Provider value={{theme,toggleTheme,colors:themeColors[theme]}}>
            {children}
        </ThemeContext.Provider>
    )

}