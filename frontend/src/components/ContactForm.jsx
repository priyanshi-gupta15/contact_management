import { useState } from "react";
import { createContact, updateContact } from "../services/api";

function ContactForm({ selectedContact, onSuccess, clearSelection }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      setError("All fields are required");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Invalid email format");
      return;
    }

    if (formData.phone.length < 10) {
      setError("Phone must be at least 10 digits");
      return;
    }

    try {
      if (selectedContact) {
        await updateContact(selectedContact.id, formData);
      } else {
        await createContact(formData);
      }

      setFormData({ name: "", email: "", phone: "" });
      setError("");
      clearSelection();
      onSuccess();
    } catch {
      setError("Email already exists or server error");
    }
  };

  // Sync form ONLY when clicking Edit
  const startEdit = (contact) => {
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <h2 className="text-lg font-semibold mb-2">
        {selectedContact ? "Edit Contact" : "Add Contact"}
      </h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 rounded"
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded"
        />

        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-2 rounded"
        />
      </div>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        {selectedContact ? "Update" : "Add"}
      </button>
    </form>
  );
}


export default ContactForm;

