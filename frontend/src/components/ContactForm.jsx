import { useState } from "react";
import { createContact, updateContact } from "../services/api";
import toast from "react-hot-toast";

function ContactForm({ selectedContact, onSuccess, clearSelection }) {
  const [formData, setFormData] = useState({
    name: selectedContact?.name || "",
    email: selectedContact?.email || "",
    phone: selectedContact?.phone || "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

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
        toast.success("Contact updated successfully");
      } else {
        await createContact(formData);
        toast.success("Contact added successfully");
      }

      clearSelection();
      onSuccess();
    } catch {
      toast.error("Email already exists or server error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <h2 className="text-xl font-semibold mb-4">
        {selectedContact ? "Edit Contact" : "Add Contact"}
      </h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-3 rounded-lg"
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-3 rounded-lg"
        />

        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-3 rounded-lg"
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg">
          {selectedContact ? "Update" : "Add"}
        </button>

        {selectedContact && (
          <button
            type="button"
            onClick={clearSelection}
            className="bg-gray-300 px-5 py-2 rounded-lg"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
