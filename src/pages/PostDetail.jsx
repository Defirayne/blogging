import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    )
      .then((res) => res.json())
      .then((data) => setPost(data));

    fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}/comments`
    )
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, [id]);

  if (!post) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>

      <p>{post.body}</p>

      <h2>Comments</h2>

      {comments.map((comment) => (
        <div key={comment.id}>
          <strong>{comment.name}</strong>
          <p>{comment.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PostDetail;