import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface PostForm {
  title: string;
  body: string;
}

export default function EditPost() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState<PostForm>({ title: "", body: "" });

  useEffect(() => {
    if (id) {
      axios
        .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then((res) => setFormData({ title: res.data.title, body: res.data.body }));
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, formData);
    router.push("/posts");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Edit Post</h1>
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
          style={{ backgroundColor: "orange", color: "white", padding: "5px 10px" }}
        >
          Update
        </button>
      </form>
    </div>
  );
}
