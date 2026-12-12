
import React, { useState } from "react";
import { MapPin, Home, Building2, Phone, Plus, Pencil, Trash2, Search } from "lucide-react";

function Address() {
    // purani addres.. hide krne ke liye add btn pr click krte hi show hoga 
    const [showForm, setshowForm] = useState(false);

    // all adress data rahega:
    const [form, setForm] = useState({
        name: "",
        type: "Home",
        address: "",
        phone: "",
    })
    const [addresses, setAddresses] = useState([
        {
            id: 1,
            name: "Rajni Sharma",
            type: "Home",
            address: "123, Jaipur Road, Tonk Phatak, Jaipur - 302015",
            phone: "9876543210",
            isDefault: true
        }
    ]);
    const [editId, setEditId] = useState(null);

    // Form data hide hota h 
    const saveAddress = () => {
        if (!form.address.trim()) {
            alert("Please enter your address");
            return;
        }

        const newAddress = {
            id: Date.now(),
            name: "Rajni Sharma",
            type: "Home",
            address: form.address,
            phone: "9876543210",
            isDefault: false
        };

        setAddresses([...addresses, newAddress]);
        setForm({ ...form, address: "" });
        setShowForm(false);
    };

    // remove
    const removeAddress = (id) => {
        setAddresses(addresses.filter((item) => item.id !== id));
    };

    // update:
    const updateAddress = () => {
        setAddresses(addresses.map((item) =>
            item.id === editId
                ? { ...item, address: form.address }
                : item
        ));

        setEditId(null);
        setForm({ ...form, address: "" });
        setShowForm(false);
    };
    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-5">

            <div className="flex justify-between items-center mb-5">
                <div>
                    <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <MapPin size={21} className="text-purple-600" /> My Addresses
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">Manage your delivery addresses</p>
                </div>
            </div>

            <div className="flex items-center bg-white border border-gray-200 rounded-lg px-3 py-2.5 mb-5 max-w-md shadow-sm">
                <Search size={17} className="text-gray-400" />
                <input
                    type="text"
                    placeholder="Add new address..."
                    className="outline-none px-3 text-sm w-full"
                />
                <button
                    onClick={() => setshowForm(true)}
                    className="bg-purple-600 text-white px-3 py-1.5 rounded-md text-xs flex items-center gap-1">
                    <Plus size={14} /> Add
                </button>
            </div>
            {showForm && (
                <div className="bg-white border rounded-xl p-4 mb-5 shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-800 mb-3">
                        Add New Address
                    </h2>

                    <textarea
                        placeholder="Enter your complete address (House No., Street, Area, City, State, PIN Code)"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        rows={3}
                        className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-purple-500 resize-none"
                    />

                    <div className="flex justify-end gap-2 mt-3">
                        <button
                            onClick={() => {
                                setshowForm(false);
                                setEditId(null);
                                setForm({
                                    name: "",
                                    type: "Home",
                                    address: "",
                                    phone: ""
                                });
                            }}
                            className="border px-4 py-2 rounded-lg text-xs text-gray-600"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={editId ? updateAddress : saveAddress}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg text-xs">
                            Save Address
                        </button>
                    </div>
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* <div className="bg-white border border-purple-300 rounded-lg p-4 shadow-sm">
          <div className="flex gap-3">
            <div className="bg-purple-50 text-purple-600 p-3 rounded-lg h-fit">
              <Home size={22}/>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center gap-2">
                <h3 className="font-semibold text-sm text-gray-800">Rajni Sharma</h3>
                <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-1 rounded-full">Home</span>
              </div>

              <p className="text-xs text-gray-500 mt-2">123, Jaipur Road, Tonk Phatak, Jaipur - 302015</p>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-2">
                <Phone size={13}/> 9876543210
              </p>

              <span className="text-[10px] text-green-700 mt-2 inline-block">✓ Default Address</span>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t mt-3 pt-3">
            <button className="text-xs text-purple-600 border border-purple-200 rounded-md px-3 py-1.5 flex items-center gap-1">
              <Pencil size={12}/> Update
            </button>
            <button 
            onClick={() => removeAddress(a.id)}
            className="text-xs text-red-500 border border-red-200 rounded-md px-3 py-1.5 flex items-center gap-1">
              <Trash2 size={12}/> Remove
            </button>
          </div>
        </div> */}
                {addresses.map((a) => (
                    <div key={a.id} className="bg-white border border-purple-300 rounded-lg p-4 shadow-sm">
                        <div className="flex gap-3">
                            <div className="bg-purple-50 text-purple-600 p-3 rounded-lg h-fit">
                                <Home size={22} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-sm text-gray-800">{a.name}</h3>
                                    <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                        {a.type}
                                    </span>
                                </div>

                                <p className="text-xs text-gray-500 mt-2">{a.address}</p>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-2">
                                    <Phone size={13} /> {a.phone}
                                </p>

                                {a.isDefault && (
                                    <span className="text-[10px] text-green-700 mt-2 inline-block">
                                        ✓ Default Address
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 border-t mt-3 pt-3">
                            <button
                                onClick={() => {
                                    setEditId(a.id);
                                    setForm({ ...form, address: a.address });
                                    setshowForm(true);
                                }}
                                className="text-xs text-purple-600 border border-purple-200 rounded-md px-3 py-1.5">
                                <Pencil size={12} className="inline" /> Update
                            </button>

                            <button
                                onClick={() => removeAddress(a.id)}
                                className="text-xs text-red-500 border border-red-200 rounded-md px-3 py-1.5"
                            >
                                <Trash2 size={12} className="inline" /> Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Address;
