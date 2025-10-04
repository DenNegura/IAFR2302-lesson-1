import { useState, useEffect } from "react";
import { PostView, PostCreate } from "./components/Post";
import "./App.css";

function App() {
  const [posts, setPosts] = useState(null);

  const [isCreate, setIsCreate] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((posts) => setPosts(posts));
  }, []);

  const editHander = (editPost) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) => (post.id === editPost.id ? editPost : post))
    );
  };

  const onDeleteHandler = (postId) => {
    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postId)
    );
  };

  const onCreateHandler = (post) => {
    if (post === null) {
      setIsCreate(false);
      return;
    }
    const { id, userId } = posts[posts.length - 1];
    post.id = id + 1;
    post.userId = userId;

    setPosts((currentPosts) => [post, ...currentPosts]);
  };

  if (!posts) {
    return null;
  }

  return (
    <>
      <div className="card">
        {isCreate ? (
          <PostCreate onCreate={onCreateHandler} />
        ) : (
          <button onClick={() => setIsCreate(true)}>create</button>
        )}
        <div>Posts:</div>
        {posts.map((el) => (
          <PostView
            item={el}
            key={el.id}
            onEdit={editHander}
            onDelete={onDeleteHandler}
          />
        ))}
      </div>
    </>
  );
}

export default App;
