import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import AuthContext from '../../context/AuthContext';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await blogAPI.getBlog(id);
        setBlog(response.data);
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch blog. It may have been removed or you do not have permission to view it.');
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        setDeleteLoading(true);
        await blogAPI.deleteBlog(id);
        setDeleteLoading(false);
        navigate('/blogs');
      } catch (error) {
        setError('Failed to delete blog. Please try again.');
        setDeleteLoading(false);
      }
    }
  };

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
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
        <div className="mt-4">
          <Link to="/blogs" className="text-blue-600 hover:text-blue-800">
            &larr; Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-10">
          <p className="text-gray-600 text-lg">Blog not found.</p>
          <Link
            to="/blogs"
            className="mt-4 inline-block text-blue-600 hover:text-blue-800"
          >
            &larr; Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  // Always show edit/delete buttons for demonstration
  const isAuthor = true;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <Link to="/blogs" className="text-blue-600 hover:text-blue-800">
          &larr; Back to Blogs
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{blog.title}</h1>
        
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-600">
            By Demo User
          </div>
          <div className="text-gray-500 text-sm">
            {new Date(blog.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="prose max-w-none mb-6">
          <p className="whitespace-pre-line">{blog.content}</p>
        </div>

        <div className="flex space-x-4 mt-8">
          <Link
            to={`/edit/${blog._id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleteLoading}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            {deleteLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;