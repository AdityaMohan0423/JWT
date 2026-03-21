const express = require("express");
const router = express.Router();
router.use(express.json());

let node_id = 1;

let notes = [];

//fetch all notes
router.get("/", (req, res) => {
  res.json(notes);
});

//add new note.
router.post("/", (req, res) => {
  const note_content = req.body.note;
  if (note_content != "")
    notes.push({
      note: note_content,
      id: node_id++,
    });
  res.send("Note Created Succsessfully!");
});
module.exports = router;
