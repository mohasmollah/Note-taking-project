import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { useParams } from "react-router-dom";

function NoteList() {
  const [notes, setnotes] = useState([]);
  const navigator = useNavigate();
  const { id } = useParams();
  const handleDelete = async (id) => {
     const confirmDelete = window.confirm("Are you sure you want to delete this note?");
  if (!confirmDelete) return;

    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://127.0.0.1:8000/api/notes/${id}/`, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      setnotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {}
  };

  useEffect(() => {
    const fetchNotes = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/notes/", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        setnotes(response.data);
      } catch (err) {}
    };

    fetchNotes();
  }, []);
  const onnavigate = () => {
    navigator("/notes-form");
  };
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        {notes.map((note) => (
          <div className="col-md-6 mb-4" key={note.id}>
            <div className="note-box p-4 rounded shadow text-white">
              <h4 className="mb-3">{note.title}</h4>
              <p className="note-content mb-4">{note.content}</p>
              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-outline-light"
                  onClick={() => navigator(`/edit-note/${note.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(note.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NoteList;
