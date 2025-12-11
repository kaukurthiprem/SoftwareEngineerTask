import { gql, useQuery, useMutation } from "@apollo/client";
import { Link, useNavigate } from "react-router-dom";

const GET_PROJECTS = gql`
  query Projects($slug: String!) {
    projectsByOrg(slug: $slug) {
      id
      name
      status
    }
  }
`;

const DELETE_PROJECT = gql`
  mutation DeleteProject($projectId: Int!) {
    deleteProject(projectId: $projectId) {
      ok
    }
  }
`;

export default function ProjectDashboard() {
  const navigate = useNavigate();
  const { data, loading, error } = useQuery(GET_PROJECTS, {
    variables: { slug: "demo-org" }, // replace if needed
  });

  const [deleteProject] = useMutation(DELETE_PROJECT, {
    refetchQueries: [{ query: GET_PROJECTS, variables: { slug: "demo-org" } }],
  });

  const handleDelete = async (projectId: number) => {
    if (!window.confirm("Delete this project?")) return;
    await deleteProject({ variables: { projectId } });
  };

  if (loading) return <p className="p-6 text-lg">Loading projects...</p>;
  if (error) return <p className="p-6 text-lg text-red-600">{error.message}</p>;

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Project Dashboard</h1>

        <div>
          <Link to="/create-project">
            <button className="bg-green-600 text-white px-4 py-2 rounded mr-3">
              + Create New Project
            </button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.projectsByOrg.map((project: any) => (
          <div
            key={project.id}
            className="p-4 bg-white border rounded shadow flex justify-between items-center"
          >
            <Link to={`/project/${project.id}`} className="flex-1">
              <h2 className="text-xl font-semibold">{project.name}</h2>
              <p className="text-gray-600">{project.status}</p>
            </Link>

            <div className="ml-4 flex flex-col">
              <button
                onClick={() => navigate(`/project/${project.id}/create-task`)}
                className="mb-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                + Task
              </button>

              <button
                onClick={() => handleDelete(project.id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
