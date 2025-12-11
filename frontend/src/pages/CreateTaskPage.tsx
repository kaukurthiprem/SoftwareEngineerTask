import { gql, useMutation } from "@apollo/client";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

const CREATE_TASK = gql`
  mutation CreateTask(
    $projectId: Int!
    $title: String!
    $description: String
    $status: String
    $assigneeEmail: String
    $dueDate: Date
  ) {
    createTask(
      projectId: $projectId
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

export default function CreateTaskPage() {
  const { id } = useParams();
  const projectId = Number(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [email, setEmail] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [createTask] = useMutation(CREATE_TASK);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await createTask({
      variables: {
        projectId,
        title,
        description,
        status,
        assigneeEmail: email,
        dueDate: dueDate || null,
      },
    });

    navigate(`/project/${projectId}`);
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Create New Task</h1>
        <form onSubmit={handleSubmit}>
          <label className="block mb-1">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />

          <label className="block mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />

          <label className="block mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>

          <label className="block mb-1">Assignee Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />

          <label className="block mb-1">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-2 border rounded mb-4"
          />

          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
