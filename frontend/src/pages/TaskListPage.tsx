import { gql, useQuery } from "@apollo/client";
import { useParams, Link } from "react-router-dom";

const GET_TASKS = gql`
  query GetTasks($projectId: Int!) {
    tasksByProject(projectId: $projectId) {
      id
      title
      status
      assigneeEmail
    }
  }
`;

export default function TaskListPage() {
  const { id } = useParams();
  const projectId = Number(id);

  const { data, loading, error } = useQuery(GET_TASKS, {
    variables: { projectId },
  });

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p className="text-red-600">Error loading tasks</p>;

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Tasks for Project {projectId}</h1>
          <Link to={`/project/${projectId}/create-task`}>
            <button className="bg-blue-600 text-white px-3 py-1 rounded">
              + Add New Task
            </button>
          </Link>
        </div>

        <div className="grid gap-4">
          {data.tasksByProject.map((task: any) => (
            <Link
              key={task.id}
              to={`/task/${task.id}`}
              className="block p-4 bg-white border rounded shadow"
            >
              <h2 className="text-lg font-semibold">{task.title}</h2>
              <p className="text-sm text-gray-600">Status: {task.status}</p>
              <p className="text-sm text-gray-600">Assignee: {task.assigneeEmail || "None"}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
