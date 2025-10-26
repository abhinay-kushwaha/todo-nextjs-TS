"use client";
import { useState } from "react";

type Todo = {
    id: string;
    text: string;
    completed: boolean;
};

export default function TodoItem({
    todo,
    onToggle,
    onDelete,
    onEdit,
}: {
    todo: Todo;
    onToggle: (id: string, completed: boolean) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
    onEdit: (id: string, text: string) => Promise<void>;
}) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(todo.text);
    const [loading, setLoading] = useState(false);

    async function submitEdit(e?: React.FormEvent) {
        e?.preventDefault();
        if (text.trim() === todo.text) {
            setEditing(false);
            return;
        }
        setLoading(true);
        try {
            await onEdit(todo.id, text.trim());
            setEditing(false);
        } finally {
            setLoading(false);
        }
    }

    return (
        <li className="flex items-center gap-3 p-3 bg-white rounded-md shadow-sm">
            {/* <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id, !todo.completed)}
                className="w-4 h-4"
            /> */}
            {editing ? (
                <form onSubmit={submitEdit} className="flex-1">
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full border border-gray-200 rounded-md px-2 py-1"
                    />
                </form>
            ) : (
                <span className={`flex-1 ${todo.completed ? "line-through text-gray-400" : ""}`}>{todo.text}</span>
            )}
            {editing ? (
                <button onClick={submitEdit} disabled={loading} className="text-sm text-indigo-600">
                    Save
                </button>
            ) : (
                <div className="flex gap-2">
                    <button onClick={() => setEditing(true)} className="text-sm text-gray-600">
                        Edit
                    </button>
                    <button onClick={() => onDelete(todo.id)} className="text-sm text-red-600">
                        Delete
                    </button>
                </div>
            )}
        </li>
    );
}
