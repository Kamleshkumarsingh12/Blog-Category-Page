import BlogCard from "../hero/BlogCard";
import { Blog } from "../hero/types";

export default function BlogGrid({ blogs }: { blogs: Blog[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}