import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { getContacts, deleteContact } from "./services/api";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import DeleteModal from "./components/DeleteModal";

function App() {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const PER_PAGE = 5;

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

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredContacts.length / PER_PAGE);
  const paginatedContacts = filteredContacts.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE
  );

  return (
    <>
      {/* TOAST CONTAINER */}
      <Toaster position="top-right" />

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
          <input
            type="text"
            placeholder="🔍 Search by name or email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full mb-8 rounded-xl border border-gray-300 px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* FORM */}
          <div className="mb-10 bg-gray-50 rounded-xl p-6 shadow-inner">
            <ContactForm
              selectedContact={selectedContact}
              onSuccess={fetchContacts}
              clearSelection={() => setSelectedContact(null)}
            />
          </div>

          {/* LIST */}
          <ContactList
            contacts={paginatedContacts}
            onEdit={setSelectedContact}
            onDelete={(id) => {
              setDeleteId(id);
              setShowModal(true);
            }}
          />

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-4 py-2 rounded-full font-semibold ${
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

        {/* DELETE MODAL */}
        <DeleteModal
          open={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={async () => {
            await deleteContact(deleteId);
            toast.success("Contact deleted successfully");
            setShowModal(false);
            fetchContacts();
          }}
        />
      </div>
    </>
  );
}

export default App;
