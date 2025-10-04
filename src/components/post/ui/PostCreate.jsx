import { useState } from "react";
import "./Post.css";

const PostCreate = ({ onCreate }) => {
  const [post, setPost] = useState(null);

  const [errMessage, setErrMessage] = useState(null);

  const onSaveHandler = () => {
    if (!post?.title) {
      setErrMessage("title is null!");
      return;
    }
    if (!post?.body) {
      setErrMessage("body is null!");
      return;
    }
    setErrMessage(null)
    
    onCreate(post);
  };

  return (
    <div className="post-container">
      <div className="title">
        <textarea
          onInput={(e) => setPost({ ...post, title: e.target.value })}
          rows={3}
          type="text"
          value={post?.title ? post.title : ""}
        />
      </div>
      <div className="content">
        <textarea
          onInput={(e) => setPost({ ...post, body: e.target.value })}
          rows={5}
          type="text"
          value={post?.body ? post.body : ""}
        />
      </div>
      {errMessage && <div>{errMessage}</div>}
      <div>
        <button onClick={onSaveHandler}>save</button>
        <button onClick={() => onCreate(null)}>close</button>
      </div>
    </div>
  );
};

export default PostCreate;
