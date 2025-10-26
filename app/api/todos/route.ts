import connect from "../../../lib/mongoose";
import Todo from "../../../models/Todo";

export async function GET() {
    try {
        await connect();
        const todos = await Todo.find().sort({ createdAt: -1 }).lean();
        return new Response(JSON.stringify(todos), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (err: unknown) {
        return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json().catch(() => ({})) as { text?: string };
        if (!body || typeof body.text !== "string") return new Response(JSON.stringify({ error: "Missing todo text" }), { status: 400 });
        await connect();
        const created = await Todo.create({ text: body.text });
        return new Response(JSON.stringify(created), { status: 201, headers: { "Content-Type": "application/json" } });
    } catch (err: unknown) {
        return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500 });
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json().catch(() => ({})) as { id?: string; text?: string; completed?: boolean };
        if (!body || !body.id) return new Response(JSON.stringify({ error: "Missing id" }), { status: 400 });
        await connect();
        const updated = await Todo.findByIdAndUpdate(body.id, { $set: { ...(body.text !== undefined ? { text: body.text } : {}), ...(body.completed !== undefined ? { completed: body.completed } : {}) } }, { new: true }).lean();
        if (!updated) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
        return new Response(JSON.stringify(updated), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (err: unknown) {
        return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const url = new URL(request.url);
        const idFromQuery = url.searchParams.get("id");
        let id: string | null = idFromQuery;
        if (!id) {
            const body = await request.json().catch(() => ({})) as { id?: string } | undefined;
            id = body?.id ?? null;
        }
        if (!id) return new Response(JSON.stringify({ error: "Missing id" }), { status: 400 });
        await connect();
        const deleted = await Todo.findByIdAndDelete(id).lean();
        if (!deleted) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
        return new Response(null, { status: 204 });
    } catch (err: unknown) {
        return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500 });
    }
}
