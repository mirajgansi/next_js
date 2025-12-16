import Link from "next/link";

export default function Blogs() {
  const blogs = [
    { id: 1, title: "First Blog" },
    { id: 2, title: "Second Blog" },
  ];

  return (
    <div>
      <h1>All blogs</h1>

      {blogs.map((blog) => (
        <div key={blog.id}>
          <p>{blog.title}</p>

          <Link href={`/blogs/${blog.id}/edit`}>
            <button className="border rounded-xl bg-yellow-500 p-2">Edit</button>
          </Link>
           <Link href={`/blogs/${blog.id}/delete`}>
            <button className="border rounded-xl bg-red-600 p-2 m-2">delete</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
