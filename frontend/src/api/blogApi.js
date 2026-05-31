import axios from "axios";

const API = "http://localhost:5000/blogs";

export const getBlogs = () =>
  axios.get(API);

export const getSingleBlog = (id) =>
  axios.get(`${API}/${id}`);

export const addBlog = (data) =>
  axios.post(API, data);

export const updateBlog = (id, data) =>
  axios.put(`${API}/${id}`, data);

export const deleteBlog = (id) =>
  axios.delete(`${API}/${id}`);