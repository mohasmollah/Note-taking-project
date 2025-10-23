import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/notes/${id}/`,
          {
            headers: { Authorization: `Token ${token}` },
          }
        );
        setTitle(response.data.title);
        setContent(response.data.content);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching note:", err);
      }
    };
    fetchNote();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/notes/${id}/`,
        {
          title,
          content,
        },
        {
          headers: { Authorization: `Token ${token}` },
        }
      );
      navigate("/note-lists");
    } catch (err) {
      console.error("Error updating note:", err);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form onSubmit={handleUpdate} className="container py-5 ">
      <h3 className="text-light">Edit Note</h3>
      <div className="mb-3">
        <label>Title</label>
        <input
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label>Content</label>
        <textarea
          className="form-control"
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary">
        Update Note
      </button>
    </form>
  );
}

export default EditNote;
