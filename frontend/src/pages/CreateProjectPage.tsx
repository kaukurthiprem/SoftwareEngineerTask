import { gql, useMutation } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CREATE_PROJECT = gql`
  mutation CreateProject(
    $orgSlug: String!
    $name: String!
    $description: String
    $status: String
    $dueDate: Date
  ) {
    createProject(
      orgSlug: $orgSlug
      name: $name
      description: $description
      status: $status
      dueDate: $dueDate
    ) {
      project {
        id
        name
      }
    }
  }
`;

export default function CreateProjectPage() {
  const navigate = useNavigate();
  const [createProject] = useMutation(CREATE_PROJECT);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await createProject({
      variables: {
        orgSlug: "demo-org",
        name,
        description,
        status,
        dueDate: dueDate || null,
      },
    });
    navigate("/");
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Create New Project</h1>
        <form onSubmit={handleSubmit}>
          <label className="block mb-1">Project Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />
          <label className="block mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          ></textarea>
          <label className="block mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="ON_HOLD">ON_HOLD</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
          <label className="block mb-1">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-2 border rounded mb-4"
          />
          <div className="flex justify-end">
            <button className="bg-green-600 text-white px-4 py-2 rounded">
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
