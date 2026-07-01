import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.tasks);
    } catch (error) {
      console.log(error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/tasks", formData);
      setFormData({ title: "", description: "" });
      fetchTasks();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const updateTask = async (id) => {
    const title = prompt("Enter new title");
    if (!title) return;
    try {
      await API.put(`/tasks/${id}`, { title });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div style={{ backgroundColor: "#eef2ff", minHeight: "100vh", paddingTop: "30px", paddingBottom: "40px" }}>
        <div className="container" style={{ maxWidth: "680px" }}>

          {/* Page Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="fw-bold mb-0">My Tasks</h4>
              <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                {tasks.length} task{tasks.length !== 1 ? "s" : ""} in total
              </p>
            </div>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={logout}
              style={{ borderRadius: "8px" }}
            >
              Logout
            </button>
          </div>

          {/* Add Task Card */}
          <div
            className="card border-0 shadow-sm p-4 mb-4"
            style={{ borderRadius: "14px" }}
          >
            <h6 className="fw-semibold mb-3">Add a New Task</h6>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Task title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  style={{ borderRadius: "8px", padding: "10px 14px" }}
                />
              </div>
              <div className="mb-3">
                <textarea
                  name="description"
                  className="form-control"
                  placeholder="Add a short description (optional)"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  style={{ borderRadius: "8px", padding: "10px 14px", resize: "none" }}
                />
              </div>
              <button
                type="submit"
                className="btn text-white fw-medium"
                disabled={loading}
                style={{
                  backgroundColor: "#4f46e5",
                  borderColor: "#4f46e5",
                  borderRadius: "8px",
                  padding: "8px 20px",
                }}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Adding...
                  </>
                ) : (
                  "+ Add Task"
                )}
              </button>
            </form>
          </div>

          {/* Task List */}
          {fetching ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
              <p className="mt-2 text-muted" style={{ fontSize: "14px" }}>Loading tasks...</p>
            </div>
          ) : tasks.length === 0 ? (
            <div
              className="card border-0 shadow-sm text-center py-5"
              style={{ borderRadius: "14px" }}
            >
              <p className="text-muted mb-0" style={{ fontSize: "15px" }}>
                No tasks yet. Add one above!
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;