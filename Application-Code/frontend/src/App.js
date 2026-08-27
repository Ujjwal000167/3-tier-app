import React from "react";
import Tasks from "./Tasks";
import { Paper, TextField, Checkbox, Button } from "@material-ui/core";
import "./App.css"; // Update your CSS file accordingly

class App extends Tasks {
    state = { tasks: [], currentTask: "" };

    render() {
        const { tasks, currentTask } = this.state;
        const total = tasks.length;
        const done = tasks.filter((t) => t.completed).length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        return (
            <div className="app">
                <header className="app-header">
                    <div className="app-header-inner">
                        <div className="app-title-block">
                            <h1>My To-Do List</h1>
                            <p className="app-subtitle">
                                {total === 0
                                    ? "Nothing on your plate yet"
                                    : `${done} of ${total} done`}
                            </p>
                        </div>
                        <div className="progress-ring" style={{ "--pct": pct }}>
                            <span className="progress-ring-label">{pct}%</span>
                        </div>
                    </div>
                </header>
                <div className="main-content">
                    <Paper elevation={0} className="todo-container">
                        <form onSubmit={this.handleSubmit} className="task-form">
                            <TextField
                                variant="outlined"
                                size="small"
                                className="task-input"
                                value={currentTask}
                                required={true}
                                onChange={this.handleChange}
                                placeholder="Add a new task"
                            />
                            <Button className="add-task-btn" variant="contained" type="submit" disableElevation>
                                Add Task
                            </Button>
                        </form>
                        <div className="tasks-list">
                            {tasks.length === 0 && (
                                <div className="empty-state">
                                    <span className="empty-state-icon">✓</span>
                                    <p>No tasks yet. Add your first one above.</p>
                                </div>
                            )}
                            {tasks.map((task) => (
                                <Paper key={task._id} elevation={0} className="task-item">
                                    <Checkbox
                                        checked={task.completed}
                                        onClick={() => this.handleUpdate(task._id)}
                                        className="task-checkbox"
                                    />
                                    <div className={task.completed ? "task-text completed" : "task-text"}>
                                        {task.task}
                                    </div>
                                    <Button
                                        onClick={() => this.handleDelete(task._id)}
                                        className="delete-task-btn"
                                        aria-label="Delete task"
                                    >
                                        Delete
                                    </Button>
                                </Paper>
                            ))}
                        </div>
                    </Paper>
                </div>
            </div>
        );
    }
}

export default App;
