"use client";
import { useEffect, useState } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

type Todo = {
    _id?: string;
    id?: string;
    text: string;
    completed: boolean;
    createdAt?: string;
};

export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTodos();
    }, []);

    async function fetchTodos() {
        setLoading(true);
        try {
            const res = await fetch("/api/todos");
            if (res.ok) {
                const data = await res.json();
                setTodos(data || []);
            }
        } finally {
            setLoading(false);
        }
    }

    async function addTodo(text: string) {
        const res = await fetch("/api/todos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
        if (res.ok) {
            const created = await res.json();
            setTodos((s) => [created, ...s]);
        }
    }

    async function toggleTodo(id: string, completed: boolean) {
        const res = await fetch("/api/todos", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, completed }) });
        if (res.ok) {
            const updated = await res.json();
            setTodos((s) => s.map((t) => (t.id === updated._id || t.id === updated.id ? { ...t, ...updated } : t)));
        }
    }

    async function deleteTodo(id: string) {
        const res = await fetch(`/api/todos?id=${encodeURIComponent(id)}`, { method: "DELETE" });
        if (res.status === 204) {
            setTodos((s) => s.filter((t) => t.id !== id && t._id !== id));
        }
    }

    async function editTodo(id: string, text: string) {
        const res = await fetch("/api/todos", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, text }) });
        if (res.ok) {
            const updated = await res.json();
            setTodos((s) => s.map((t) => (t.id === updated._id || t.id === updated.id ? { ...t, ...updated } : t)));
        }
    }

    return (
        <div className="text-black max-w-2xl mx-auto mt-12 p-6 bg-gray-50 rounded-lg">
            <h1 className="text-2xl font-semibold mb-4 text-black">My Todos</h1>
            <TodoForm onAdd={addTodo} />
            {loading ? (
                <p className="mt-4">Loading todos…</p>
            ) : (
                <ul className="mt-4 grid gap-3">
                    {todos.map((t) => {
                        const itemId = t.id ?? t._id ?? "";
                        return (
                            <TodoItem
                                key={itemId}
                                todo={{ id: itemId, text: t.text, completed: t.completed }}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                                onEdit={editTodo}
                            />
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
