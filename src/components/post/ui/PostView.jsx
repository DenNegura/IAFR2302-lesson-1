import { useState } from "react";
import "./Post.css";

export default function PostView({ item, onEdit, onDelete }) {
  const [inEditMode, setInEditMode] = useState(false);

  const [editPost, setEditPost] = useState(item);

  const titleHandler = (title) => {
    setEditPost({ ...editPost, title });
  };

  const bodyHandler = (body) => {
    setEditPost({ ...editPost, body });
  };

  const saveHandler = () => {
    setInEditMode(false);
    onEdit(editPost)
  };

  const editHandler = () => {
    if (inEditMode) {
      setEditPost(item);
    }
    setInEditMode(!inEditMode);
  };

  const onDeleteHandler = () => {
    onDelete(item.id);
  }

  return (
    <div className="post-container">
      <div>{item.id}</div>
      <div className="title">
        {!inEditMode && item.title}
        {inEditMode && (
          <textarea
            onInput={(e) => titleHandler(e.target.value)}
            rows={3}
            type="text"
            value={editPost.title}
          />
        )}
      </div>
      <div className="content">
        {!inEditMode && item.body}
        {inEditMode && (
          <textarea
            onInput={(e) => bodyHandler(e.target.value)}
            rows={5}
            type="text"
            value={editPost.body}
          />
        )}
      </div>
      <div>
        <button onClick={editHandler}>{inEditMode ? "back" : "change"}</button>
        {inEditMode && <button onClick={saveHandler}>save</button>}
        <button onClick={onDeleteHandler}>delete</button>
      </div>
    </div>
  );
}
