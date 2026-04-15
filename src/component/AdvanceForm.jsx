import React, { useState } from 'react'

const AdvanceForm = () => {
      const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    gender: '', // For radio buttons
    subscribe: false // For checkbox
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    // Checkboxes use 'checked', other inputs use 'value'
    const finalValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Reset form
    setFormData({ fullName: '', email: '', gender: '', subscribe: false });
  };
  return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-md flex flex-col gap-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">Registration</h2>

        {/* Text Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="border rounded-md p-2 outline-blue-500"
            placeholder="John Doe"
            required
          />
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-md p-2 outline-blue-500"
            placeholder="john@example.com"
            required
          />
        </div>

        {/* Radio Buttons */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">Gender</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="gender" 
                value="male" 
                checked={formData.gender === 'male'}
                onChange={handleChange} 
                className="w-4 h-4"
              /> Male
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="gender" 
                value="female" 
                checked={formData.gender === 'female'}
                onChange={handleChange} 
                className="w-4 h-4"
              /> Female
            </label>
          </div>
        </div>

        {/* Checkbox */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="subscribe"
            id="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
            className="w-5 h-5 accent-blue-600 cursor-pointer"
          />
          <label htmlFor="subscribe" className="text-gray-700 cursor-pointer">
            Subscribe to newsletter
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-md transition-colors"
        >
          Submit Form
        </button>
      </form>
    </div>
  )
}

export default AdvanceForm