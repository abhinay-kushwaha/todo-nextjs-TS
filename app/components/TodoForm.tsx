"use client";
import { useEffect, useRef, useState } from "react";

export default function TodoForm({ onAdd }: { onAdd: (text: string) => Promise<void> }) {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    async function submit(e?: React.FormEvent) {
        e?.preventDefault();
        if (!text.trim()) return;
        setLoading(true);
        try {
            await onAdd(text.trim());
            setText("");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={submit} className="flex gap-3 items-center" role="form">
            <input
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What do you want to do today?"
                disabled={loading}
                aria-label="New todo" 
                ref={inputRef} 
            />
            <button
                type="submit"
                disabled={loading}
                className="rounded-md bg-indigo-600 text-white px-4 py-2 disabled:opacity-60"
            >
                {loading ? "Adding..." : "Add"}
            </button>
        </form>
    );
}
