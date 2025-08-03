import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { blogAPI } from "../../services/api";
import AuthContext from "../../context/AuthContext";

const BlogsList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await blogAPI.getBlogs();
        setBlogs(response.data);
        setLoading(false);
      } catch (error) {
        setError("Failed to fetch blogs. Please try again later.");
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Blogs</h1>
        <Link
          to="/create"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Create New Blog
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-600 text-lg">No blogs found.</p>
          <Link
            to="/create"
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Create Your First Blog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2 truncate">
                  {blog.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.content.substring(0, 150)}
                  {blog.content.length > 150 ? "..." : ""}
                </p>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-gray-500">By Demo User</span>
                  <Link
                    to={`/blogs/${blog._id}`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Read More
                  </Link>
                </div>

                <div className="flex space-x-2 mt-3 pt-3 border-t border-gray-100">
                  <Link
                    to={`/edit/${blog._id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1 px-2 rounded"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this blog?"
                        )
                      ) {
                        blogAPI
                          .deleteBlog(blog._id)
                          .then(() => {
                            // Remove the blog from the state
                            setBlogs(blogs.filter((b) => b._id !== blog._id));
                          })
                          .catch((err) => {
                            setError(
                              "Failed to delete blog. Please try again."
                            );
                          });
                      }
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-1 px-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogsList;
