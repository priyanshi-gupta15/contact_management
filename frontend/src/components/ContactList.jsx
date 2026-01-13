function ContactList({ contacts = [], onEdit, onDelete }) {
  if (contacts.length === 0) {
    return <p className="text-center text-slate-500 py-8">No contacts found</p>;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c.id} className="border-t hover:bg-slate-50 transition">
              <td className="p-4 font-medium text-slate-800">{c.name}</td>
              <td className="p-4 text-indigo-600">{c.email}</td>
              <td className="p-4 text-slate-700">{c.phone}</td>
              <td className="p-4 text-center space-x-2">
                <button
                  onClick={() => onEdit(c)}
                  className="px-3 py-1.5 rounded-md bg-emerald-500 text-white hover:bg-emerald-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(c.id)}
                  className="px-3 py-1.5 rounded-md bg-rose-500 text-white hover:bg-rose-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContactList;
