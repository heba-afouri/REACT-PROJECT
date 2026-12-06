import { useEffect, useState, useContext } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

// ICONS
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

// COMPONENTS
import Todo from "./Todo";
import Grid from "@mui/material/Grid";

//  OTHERS
import { TodosContext } from "../contexts/TodosContext";
import { texts } from "../lang";

// ID UUID
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const { todos, setTodos, lang, setLang } = useContext(TodosContext);
  const t = texts[lang];
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setdisplayedTodosType] = useState("all");

  // filteration arrys منجز : وغير منجز : الكل
  const CompletedTodos = todos.filter((t) => {
    return t.isCompleted;
  });
  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToBeRendered = todos;

  if (displayedTodosType == "complated") {
    todosToBeRendered = CompletedTodos;
  } else if (displayedTodosType == "non-complated") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  const todojsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    const rawTodos = localStorage.getItem("todos");
    if (rawTodos) {
      try {
        const storageTodos = JSON.parse(rawTodos);
        if (Array.isArray(storageTodos)) {
          setTodos(storageTodos);
        }
      } catch {
        // ignore invalid localStorage data
      }
    }
  }, [setTodos]);

  function changeDisplayedType(e, newType) {
    if (newType !== null) {
      setdisplayedTodosType(newType);
    }
  }

  function handelAddClick() {
    if (!titleInput.trim()) return;
    const newTodos = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodos];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }

  return (
    <Container maxWidth="sm">
      <Card
        className="todoListCard"
        sx={{ minWidth: 275 }}
        style={{
          maxHeight: "80vh",
          overflowY: "auto",
          direction: "rtl",
          colorScheme: "light",
        }}
      >
        <CardContent style={{ direction: "ltr" }}>
          <div style={{ position: "relative" }}>
            <Button
              size="small"
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              sx={{
                position: "absolute",
                top: 0,
                right: 0,
                minWidth: "auto",
                px: 1.5,
                py: 0.25,
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#450920",
                backgroundColor: "#cdb4db",
                borderRadius: "20px",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#ffafcc",
                },
              }}
            >
              {t.switch}
            </Button>
            <Typography
              variant="h3"
              style={{
                textAlign: "center",
                color: "#450920",
                // border: "solid #450920 3px ",
              }}
            >
              {t.title}
            </Typography>
          </div>
          <Divider sx={{ my: 2 }} />

          {/* FILTER BUTTONS*/}
          <ToggleButtonGroup
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            // fullWidth
            style={{ direction: "ltr", marginTop: "30px" }}
            color="primary"
          >
            <ToggleButton value="non-complated">{t.pending}</ToggleButton>
            <ToggleButton value="complated">{t.completed}</ToggleButton>
            <ToggleButton
              value="all"
              style={
                {
                  // backgroundColor: "#d88180",
                  // color: "#fefae0",
                }
              }
            >
              {t.all}
            </ToggleButton>
          </ToggleButtonGroup>
          {/*======== FILTER BUTTONS ======*/}

          {/* ALL TODOS */}
          {todojsx}
          {/* ====== ALL TODOS ====== */}

          {/* INPUT + ADD BUTTON */}

          {/* ACTION BUTTONS */}
          <Grid
            container
            sx={{ marginTop: "10px", alignItems: "center" }}
            spacing={2}
          >
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                style={{
                  width: "100%",
                  height: "100%",
                  color: "rgb(0 0 0 / 50%)",
                  // background: "#dbc0b4",
                }}
                onClick={() => {
                  handelAddClick();
                }}
                disabled={!titleInput.trim()}
              >
                {t.add}
              </Button>
            </Grid>

            <Grid
              size={8}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <TextField
                style={{ width: "100%", borderColor: "#d88180" }}
                id="outlined-basic"
                label={t.taskLabel}
                variant="outlined"
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
              />
            </Grid>
          </Grid>
          {/*  */}
          {/* ===== INPUT + ADD BUTTON ===== */}
        </CardContent>
      </Card>
    </Container>
  );
}
