import React, { useState } from "react";
import { Upload } from "lucide-react";

const FirmRegistration = () => {
  const [activeTab, setActiveTab] = useState("firm");
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // Store submitted data
  const [firmData, setFirmData] = useState(null);
  const [bankData, setBankData] = useState(null);

  // Handle form submit
  const handleSubmit = (e, type) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    if (type === "firm") {
      setFirmData(data);
      setPopupMessage("✅ Firm Details Submitted Successfully!");
    } else {
      setBankData(data);
      setPopupMessage("✅ Bank Details Submitted Successfully!");
    }
    setShowPopup(true);
    e.target.reset(); // clear form after submit
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-lg p-6 relative">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-4">Add New Firm</h2>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab("firm")}
          className={`px-6 py-2 font-medium ${
            activeTab === "firm"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Firm Details
        </button>
        <button
          onClick={() => setActiveTab("bank")}
          className={`px-6 py-2 font-medium ${
            activeTab === "bank"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Bank Details
        </button>
      </div>

      {/* Firm Details Form */}
      {activeTab === "firm" && (
        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={(e) => handleSubmit(e, "firm")}
        >
          <div>
            <label className="block text-sm font-medium">Firm ID *</label>
            <input
              type="text"
              name="firmId"
              placeholder="Enter Firm ID"
              className="w-full border rounded-lg p-2 mt-1"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Reg No</label>
            <input
              type="text"
              name="regNo"
              placeholder="Enter Reg No"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">Shop Name</label>
            <input
              type="text"
              name="shopName"
              placeholder="Enter Shop Name"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter Address"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">Description</label>
            <input
              type="text"
              name="description"
              placeholder="Enter Description"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Country</label>
            <input
              type="text"
              name="country"
              placeholder="Country"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">State</label>
            <input
              type="text"
              name="state"
              placeholder="State"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">City</label>
            <input
              type="text"
              name="city"
              placeholder="City"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile Number</label>
            <input
              type="text"
              name="mobile"
              placeholder="Enter Mobile Number"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium">GSTIN No</label>
            <input
              type="text"
              name="gstin"
              placeholder="Enter GSTIN No"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>

          {/* Logo Upload Section */}
          <div className="col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {["Main Logo", "Sub Logo", "QR Code", "Other"].map((label) => (
              <div
                key={label}
                className="flex flex-col items-center border-2 border-dashed rounded-lg p-6 text-gray-500 cursor-pointer hover:border-blue-500"
              >
                <Upload className="w-6 h-6 mb-2" />
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg mt-6"
            >
              Submit
            </button>
          </div>
        </form>
      )}

      {/* Bank Details Form */}
      {activeTab === "bank" && (
        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={(e) => handleSubmit(e, "bank")}
        >
          <div>
            <label className="block text-sm font-medium">Bank Name</label>
            <input
              type="text"
              name="bankName"
              placeholder="Enter Bank Name"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Account Number</label>
            <input
              type="text"
              name="accountNumber"
              placeholder="Enter Account Number"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">IFSC Code</label>
            <input
              type="text"
              name="ifsc"
              placeholder="Enter IFSC Code"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Branch</label>
            <input
              type="text"
              name="branch"
              placeholder="Enter Branch Name"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>
          <div className="col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg mt-6"
            >
              Save Bank Details
            </button>
          </div>
        </form>
      )}

      {/* Show Submitted Firm Details */}
      {firmData && (
        <div className="mt-6 p-4 border rounded-lg bg-gray-100">
          <h3 className="text-lg font-bold mb-2">Submitted Firm Details</h3>
          {Object.entries(firmData).map(([key, value]) => (
            <p key={key}>
              <strong>{key}:</strong> {value}
            </p>
          ))}
        </div>
      )}

      {/* Show Submitted Bank Details */}
      {bankData && (
        <div className="mt-6 p-4 border rounded-lg bg-gray-100">
          <h3 className="text-lg font-bold mb-2">Submitted Bank Details</h3>
          {Object.entries(bankData).map(([key, value]) => (
            <p key={key}>
              <strong>{key}:</strong> {value}
            </p>
          ))}
        </div>
      )}

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center">
            <p className="text-lg font-semibold text-gray-800">{popupMessage}</p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FirmRegistration;
