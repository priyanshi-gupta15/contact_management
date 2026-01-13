import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { getContacts, deleteContact } from "./services/api";

function App() {
  const [contacts, setContacts] = useState([]); // ALWAYS array
  const [selectedContact, setSelectedContact] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const PER_PAGE = 5;

  // Fetch contacts safely
  const fetchContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
      setContacts([]);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Search filter
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredContacts.length / PER_PAGE);
  const paginatedContacts = filteredContacts.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-8">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8">
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Contacts Manager
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your contacts easily and efficiently
          </p>
        </div>

        {/* SEARCH */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="🔍 Search by name or email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* FORM */}
        <div className="mb-10 bg-gray-50 rounded-xl p-6 shadow-inner">
          <ContactForm
            selectedContact={selectedContact}
            onSuccess={fetchContacts}
            clearSelection={() => setSelectedContact(null)}
          />
        </div>

        {/* CONTACT LIST */}
        <ContactList
          contacts={paginatedContacts}
          onEdit={setSelectedContact}
          onDelete={async (id) => {
            await deleteContact(id);
            fetchContacts();
          }}
        />

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  page === i + 1
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
