import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { v4 } from "uuid";
import { TodoContext, settingToast } from "../context/TodoContext";
import { useTranslation } from "react-i18next";

const Modal = ({ isEdit, editNote }) => {
  const [title, setTitle] = useState(editNote?.title ?? "");
  const [content, setContent] = useState(editNote?.desc ?? "");
  const { addNote, closeModal } = useContext(TodoContext);
  const {t} = useTranslation();
  
  const add = () => {
    if (title.length > 2 && content.length > 2) {
      const isChanged =
        (editNote?.title != title || editNote?.desc != content) &&
        editNote &&
        isEdit;
      const item = {
        id: editNote?.id ?? v4(),
        title: title,
        desc: content,
        date: new Date().toLocaleDateString(),
        ...(isChanged && { changed: true }),
      };

      addNote(item);
      setTitle("");
      setContent("");
      closeModal();

      if (isChanged) {
        toast.info(t("noteWasEdit"), settingToast);
      } else if (!isChanged) {
        toast.success(t("noteWasAdded"), settingToast);
      }
    } else {
      toast.error(t("error"), settingToast);
    }
  };

  return (
    <div className="modal" onClick={() => closeModal()}>
      <div className="modal__block" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__block-title">
          {!isEdit ? t("addNote") : t("changeNote")}
        </h2>
        <div className="modal__block-fields">
          <label>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <span>Title</span>
          </label>
          <label>
            <input
              type="text"
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <span>Content</span>
          </label>
        </div>
        <div className="modal__block-btns">
          <button className="modal__block-btn red" onClick={() => closeModal()}>
            {t("cansel")}
          </button>
          <button className="modal__block-btn purple" onClick={() => add()}>
            {!isEdit ? t("add") : t("change")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
