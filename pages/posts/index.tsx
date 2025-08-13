import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Post {
    id: number;
    title: string;
    body: string;
}

export default function PostList() {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        axios
            .get<Post[]>("https://jsonplaceholder.typicode.com/posts?_limit=5")
            .then((res) => setPosts(res.data));
    }, []);

    const handleDelete = async (id: number) => {
        await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
        setPosts(posts.filter((post) => post.id !== id));
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Posts</h1>
            <Link href="/posts/create">
                <button style={{ backgroundColor: "green", color: "white", padding: "5px 10px" }}>
                    ➕ Add Post
                </button>
            </Link>

            <ul>
                {posts.map((post) => (
                    <li key={post.id} style={{ margin: "10px 0" }}>
                        <strong>{post.title}</strong>
                        <div>
                            <Link href={`/posts/${post.id}/edit`}>
                                <button style={{ marginRight: 5 }}>✏️ Edit</button>
                            </Link>
                            <button
                                onClick={() => handleDelete(post.id)}
                                style={{ color: "red" }}
                            >
                                ❌ Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
