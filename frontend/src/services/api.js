import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/contacts";

// Get all contacts
export const getContacts = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// Create new contact
export const createContact = async (contact) => {
  const response = await axios.post(API_BASE_URL, contact);
  return response.data;
};

// Update contact
export const updateContact = async (id, contact) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, contact);
  return response.data;
};

// Delete contact
export const deleteContact = async (id) => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};
