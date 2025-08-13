import axios from "axios";
import { useRouter } from "next/router";
import { useState } from "react";

interface PostForm {
    title: string;
    body: string;
}

export default function CreatePost() {
    const router = useRouter();
    const [formData, setFormData] = useState<PostForm>({ title: "", body: "" });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await axios.post("https://jsonplaceholder.typicode.com/posts", formData);
        router.push("/posts");
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Create Post</h1>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    style={{ display: "block", marginBottom: 10 }}
                />
                <textarea
                    placeholder="Body"
                    value={formData.body}
                    onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                    style={{ display: "block", marginBottom: 10 }}
                />
                <button
                    type="submit"
                    style={{ backgroundColor: "blue", color: "white", padding: "5px 10px" }}
                >
                    Save
                </button>
            </form>
        </div>
    );
}
