const express = require("express");
const path = require("path");
const notesRoute = require("./routes/notes.routes.js");

const app = express();
const PORT = 3000;

//serving css
app.use(express.static(path.resolve(__dirname, "frontend")));
//serving html to frontend.
app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./frontend/index.html"));
});

app.use("/notes", notesRoute);

app.listen(PORT, () => {
  console.log(`server is listening on PORT: ${PORT}`);
});
