import { gql, useQuery } from "@apollo/client";
import { useParams, Link } from "react-router-dom";

const GET_TASKS = gql`
  query Tasks($projectId: ID!) {
    project(id: $projectId) {
      id
      name
      tasks {
        id
        title
        status
      }
    }
  }
`;

export default function TaskList() {
  const { id } = useParams();


  const { data, loading, error } = useQuery(GET_TASKS, {
    variables: { projectId: id },
  });

  if (loading) return <p className="p-6 text-lg">Loading tasks...</p>;
  if (error) return <p className="p-6 text-lg text-red-600">{error.message}</p>;

  const project = data.project;

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        Tasks for: {project.name}
      </h1>

    <Link to={`/project/${id}/create-task`}>
        <button style={{ padding: "8px", marginBottom: "20px" }}>
        + Add New Task
        </button>
    </Link>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {project.tasks.map((task: any) => (
          <Link
            to={`/task/${task.id}`}
            key={task.id}
            className="p-4 bg-white border rounded shadow"
          >
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <p className="text-gray-600">{task.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
