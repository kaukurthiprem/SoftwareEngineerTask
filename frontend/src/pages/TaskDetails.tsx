import { gql, useQuery, useMutation } from "@apollo/client";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const GET_TASK = gql`
  query GetTask($id: ID!) {
    task(id: $id) {
      id
      title
      description
      status
      assigneeEmail
      dueDate
      project {
        id
      }
    }
  }
`;

const UPDATE_TASK = gql`
  mutation UpdateTask(
    $taskId: Int!
    $title: String
    $description: String
    $status: String
    $assigneeEmail: String
    $dueDate: Date
  ) {
    updateTask(
      taskId: $taskId
      title: $title
      description: $description
      status: $status
      assigneeEmail: $assigneeEmail
      dueDate: $dueDate
    ) {
      task {
        id
        title
      }
    }
  }
`;

export default function TaskEditPage() {
  const { id } = useParams();
  const taskId = Number(id);
  const navigate = useNavigate();

  const { data, loading, error } = useQuery(GET_TASK, {
    variables: { id: taskId },
  });

  const [updateTask] = useMutation(UPDATE_TASK);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [email, setEmail] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Load initial values once fetched
  useEffect(() => {
    if (data?.task) {
      setTitle(data.task.title);
      setDescription(data.task.description || "");
      setStatus(data.task.status || "TODO");
      setEmail(data.task.assigneeEmail || "");
      setDueDate(data.task.dueDate || "");
    }
  }, [data]);

  if (loading) return <p>Loading task...</p>;
  if (error) return <p>Error loading task</p>;

  const task = data.task;

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateTask({
      variables: {
        taskId,
        title,
        description,
        status,
        assigneeEmail: email,
        dueDate: dueDate || null,
      },
    });

    navigate(`/task/${taskId}`); // go back to details page
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Task #{task.id}</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <label>Title</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>

        <label>Assignee Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button type="submit">Update Task</button>
      </form>
    </div>
  );
}
