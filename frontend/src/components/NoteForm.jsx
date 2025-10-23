import { useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
function NoteForm() {
  const title = useRef();
  const content = useRef();
  const navigator = useNavigate();
  const submiteform = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const notedata = {
      title: title.current.value,
      content: content.current.value,
    };
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/notes/",
        notedata,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );
      console.log(response.data);

      title.current.value = "";
      content.current.value = "";
      navigator("/note-lists");
      toast.success("Create Note Successfully ..!!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-black">
        <form
          className="note-form bg-white p-4 rounded shadow"
          style={{ width: "100%", maxWidth: "500px" }}
          onSubmit={submiteform}
        >
          <h3 className="text-center mb-4 text-black">Create a Note</h3>

          <div className="mb-3">
            <label htmlFor="noteTitle" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="noteTitle"
              placeholder="Enter title"
              ref={title}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="noteContent" className="form-label">
              Content
            </label>
            <textarea
              className="form-control"
              id="noteContent"
              rows="5"
              placeholder="Write your note here..."
              ref={content}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Save Note
          </button>
        </form>
      </div>
    </>
  );
}
export default NoteForm;
