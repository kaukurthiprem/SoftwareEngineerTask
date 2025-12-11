import { gql, useQuery, useMutation } from "@apollo/client";
import { useParams } from "react-router-dom";
import { useState } from "react";

const GET_COMMENTS = gql`
  query TaskComments($taskId: ID!) {
    task(id: $taskId) {
      id
      title
      comments {
        id
        content
        createdAt
      }
    }
  }
`;

const ADD_COMMENT = gql`
  mutation AddComment($taskId: ID!, $content: String!) {
    createTaskComment(taskId: $taskId, content: $content) {
      comment {
        id
        content
        createdAt
      }
    }
  }
`;

export default function TaskComments() {
  const { taskId } = useParams();
  const [content, setContent] = useState("");

  const { data, loading, error, refetch } = useQuery(GET_COMMENTS, {
    variables: { taskId },
  });

  const [addComment] = useMutation(ADD_COMMENT);

  const submitComment = async () => {
    if (!content.trim()) return;

    await addComment({
      variables: { taskId, content },
    });

    setContent("");
    refetch(); // reload comments
  };

  if (loading) return <p className="p-6 text-lg">Loading comments...</p>;
  if (error) return <p className="p-6 text-lg text-red-600">{error.message}</p>;

  const task = data.task;

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        Comments for: {task.title}
      </h1>

      <div className="mb-6">
        <textarea
          className="w-full p-3 border rounded"
          rows={3}
          placeholder="Write a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={submitComment}
        >
          Add Comment
        </button>
      </div>

      <div className="space-y-4">
        {task.comments.map((c: any) => (
          <div key={c.id} className="p-4 bg-white rounded shadow border">
            <p>{c.content}</p>
            <span className="text-gray-500 text-sm">
              {new Date(c.createdAt).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
