import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import AuthContext from '../../context/AuthContext';

const CreateBlog = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { title, content } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!title.trim()) {
      tempErrors.title = 'Title is required';
      isValid = false;
    } else if (title.length > 100) {
      tempErrors.title = 'Title cannot be more than 100 characters';
      isValid = false;
    }

    if (!content.trim()) {
      tempErrors.content = 'Content is required';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        setLoading(true);
        setError(null);
        await blogAPI.createBlog(formData);
        setLoading(false);
        navigate('/blogs');
      } catch (error) {
        setError(
          error.response && error.response.data.message
            ? error.response.data.message
            : 'Failed to create blog. Please try again.'
        );
        setLoading(false);
      }
    }
  };

  // Allow anyone to create blogs for demonstration purposes
  // No authentication check

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <Link to="/blogs" className="text-blue-600 hover:text-blue-800">
          &larr; Back to Blogs
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Create New Blog</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={onChange}
              className={`shadow appearance-none border ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
              placeholder="Enter blog title"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="content">
              Content
            </label>
            <textarea
              id="content"
              name="content"
              value={content}
              onChange={onChange}
              rows="10"
              className={`shadow appearance-none border ${
                errors.content ? 'border-red-500' : 'border-gray-300'
              } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
              placeholder="Write your blog content here..."
            ></textarea>
            {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
          </div>
          
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              {loading ? 'Creating...' : 'Create Blog'}
            </button>
            <Link
              to="/blogs"
              className="inline-block align-baseline font-bold text-sm text-blue-600 hover:text-blue-800"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;