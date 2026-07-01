function TaskCard({ task, deleteTask, updateTask }) {
  const statusColor = {
    completed: { bg: "#d1fae5", text: "#065f46" },
    pending: { bg: "#fef3c7", text: "#92400e" },
    "in-progress": { bg: "#dbeafe", text: "#1e40af" },
  };

  const style = statusColor[task.status] || { bg: "#f3f4f6", text: "#374151" };

  return (
    <div
      className="card border-0 shadow-sm p-4 mb-3"
      style={{ borderRadius: "12px", borderLeft: "4px solid #4f46e5" }}
    >
      <div className="d-flex justify-content-between align-items-start">
        <div style={{ flex: 1 }}>
          <h6 className="fw-semibold mb-1" style={{ fontSize: "15px" }}>
            {task.title}
          </h6>

          {task.description && (
            <p
              className="text-muted mb-2"
              style={{ fontSize: "13px", lineHeight: "1.5" }}
            >
              {task.description}
            </p>
          )}

          <span
            className="badge"
            style={{
              backgroundColor: style.bg,
              color: style.text,
              fontSize: "11px",
              padding: "4px 10px",
              borderRadius: "20px",
              fontWeight: "500",
            }}
          >
            {task.status}
          </span>
        </div>

        <div className="d-flex gap-2 ms-3">
          <button
            className="btn btn-sm"
            onClick={() => updateTask(task._id)}
            style={{
              backgroundColor: "#ede9fe",
              color: "#4f46e5",
              borderRadius: "8px",
              fontSize: "13px",
              border: "none",
              padding: "5px 12px",
            }}
          >
            Edit
          </button>

          <button
            className="btn btn-sm"
            onClick={() => deleteTask(task._id)}
            style={{
              backgroundColor: "#fee2e2",
              color: "#dc2626",
              borderRadius: "8px",
              fontSize: "13px",
              border: "none",
              padding: "5px 12px",
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;