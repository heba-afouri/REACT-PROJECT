import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// icon
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

import { TodosContext } from "../contexts/TodosContext";
import { useContext, useState } from "react";
import { texts } from "../lang";

// DELETE MODAL
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function Todo({ todo }) {
  const [updateTodo, setUpdateTodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setshowUpdateDialog] = useState(false);
  const { todos, setTodos, lang } = useContext(TodosContext);
  const t = texts[lang];
  const isArabic = lang === "ar";

  // EVENT HANDELERS
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, isCompleted: !t.isCompleted };
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handeleDeleteDialog() {
    setShowDeleteDialog(true);
  }

  function handeleDeleteClose() {
    setShowDeleteDialog(false);
  }

  function handleUpdateClick() {
    setUpdateTodo({ title: todo.title, details: todo.details });
    setshowUpdateDialog(true);
  }
  function handleUpdateClose() {
    setshowUpdateDialog(false);
  }

  function handeleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => {
      return t.id != todo.id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handeleUpdateConfirm() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return {
          ...t,
          title: updateTodo.title,
          details: updateTodo.details,
        };
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    setshowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  return (
    <>
      {/* DELETE MODAL */}
      <Dialog
        open={showDeleteDialog}
        style={{ direction: isArabic ? "rtl" : "ltr" }}
        onClose={handeleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "black" }}>
          {t.deleteTitle}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {t.deleteDesc}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handeleDeleteClose} autoFocus>
            {t.close}
          </Button>
          <Button onClick={handeleDeleteConfirm}>{t.confirmDelete}</Button>
        </DialogActions>
      </Dialog>
      {/* === DELETE MODAL === */}

      {/* UPDATE DIALOG  */}
      <Dialog
        open={showUpdateDialog}
        style={{ direction: isArabic ? "rtl" : "ltr" }}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "black" }}>
          {t.editTitle}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="text"
            label={t.taskLabel}
            type="text"
            fullWidth
            variant="standard"
            value={updateTodo.title}
            onChange={(e) => {
              setUpdateTodo({ ...updateTodo, title: e.target.value });
            }}
          />
          <TextField
            required
            margin="dense"
            id="details"
            name="details"
            label={t.details}
            type="text"
            fullWidth
            variant="standard"
            value={updateTodo.details}
            onChange={(e) => {
              setUpdateTodo({ ...updateTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose} autoFocus>
            {t.close}
          </Button>
          <Button onClick={handeleUpdateConfirm}>{t.confirm}</Button>
        </DialogActions>
      </Dialog>
      {/* === UPDATE DIALOG === */}

      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          backgroundColor: "#d88180",
          color: "#fefae0",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2} sx={{ alignItems: "center" }}>
            {/* ACTION BUTTONS */}
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* DELETE BUTTON */}
              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: "#ffafcc",
                  color: "#fefae0",
                  border: "solid #fefae0 3px",
                }}
                onClick={() => {
                  handeleDeleteDialog();
                }}
              >
                <DeleteIcon />
              </IconButton>
              {/* === DELETE BUTTON === */}

              {/* UPDAT BUTTON */}
              <IconButton
                className="iconButton"
                aria-label="edit"
                style={{
                  backgroundColor: "#cdb4db",
                  color: "#fefae0",
                  border: "solid #fefae0 3px",
                }}
                onClick={() => {
                  handleUpdateClick();
                }}
              >
                <EditIcon />
              </IconButton>
              {/* === UPDAT BUTTON === */}

              {/* CHECK ICON BUTTON */}
              <IconButton
                className="iconButton"
                aria-label="check"
                style={{
                  background: todo.isCompleted ? "#fefae0" : "#ffc8dd",
                  color: todo.isCompleted ? "#ffc8dd" : "#fefae0",
                  border: "solid #fefae0 3px",
                }}
                onClick={() => {
                  handleCheckClick();
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*=== CHECK ICON BUTTON ===*/}
            </Grid>

            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: isArabic ? "right" : "left",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ textAlign: isArabic ? "right" : "left" }}
              >
                {todo.details}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
