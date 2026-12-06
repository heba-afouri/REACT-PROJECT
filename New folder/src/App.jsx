import "./App.css";
import TodoList from "./components/TodoList";
import "./components/todo.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { TodosContext } from "./contexts/TodosContext";
import { useEffect, useState } from "react";
import { texts } from "./lang";

import { v4 as uuidv4 } from "uuid";
const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "a",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "a",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب ",
    details: "a",
    isCompleted: false,
  },
];
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria", "Cairo", "sans-serif"].join(","),
  },
  palette: {
    primary: {
      main: "#cdb4db",
    },
  },
});

function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [lang, setLang] = useState(() =>
    localStorage.getItem("lang") === "en" ? "en" : "ar",
  );

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.title = texts[lang].pageTitle;
  }, [lang]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div
        className="App"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos, lang, setLang }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
