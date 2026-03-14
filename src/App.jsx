import Navbar from "./components/Navbar";
import Notes from "./components/Notes";
import Modal from "./components/Modal";
import editIcon from "./assets/img/edit.svg";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { TodoContext } from "./context/TodoContext";

const App = () => {
  const setLS = ()=> (localStorage.notes = notes.JSON.stringify(notes));
  const getLS = ()=> (localStorage.notes? JSON.parse(localStorage.note):[]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notes, setNotes] = useState(getLS());
  const [search, setSearch] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const filterNotes = notes.filter((item) => {
    return item.title.toLowerCase().includes(search.toLowerCase());
  });
  const closeModal = () => {
    setIsModalOpen(false);
    setIsEdit(false);
    setEditNote(null);
  };
  const openModal = () => {
    setIsModalOpen(true);
    setIsEdit(false);
    setEditNote(null);
  };
  const changeHandler = (note) => {
    setIsModalOpen(true);
    setIsEdit(true);
    setEditNote(note);
  };

  const addNote = (note) => {
    if (editNote?.id) {
      const updateNotes = notes?.map((item) => {
        if (item.id == note.id) {
          return note;
        }
        return item;
      });
      setNotes(updateNotes);
    } else {
      setNotes([...notes, note]);
    }
  };

  const delNote = (id) => {
    const filteredNotes = notes.filter((item) => item.id != id);
    setNotes(filteredNotes);
  };
  useEffect(() => {
    setLS;

  }, [notes])

  return (
    <>
      <TodoContext
        value={{
          closeModal,
          changeHandler,
          addNote,
          delNote,
          search,
          setSearch,
        }}
      >
        <Navbar />
        <Notes notes={filterNotes} />
        {isModalOpen && <Modal isEdit={isEdit} editNote={editNote} />}
        <button className="addBtn" onClick={() => openModal()}>
          <img src={editIcon} alt="" />
        </button>
        <ToastContainer />
      </TodoContext>
    </>
  );
};

export default App;
