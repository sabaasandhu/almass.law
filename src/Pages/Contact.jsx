import React, { useState } from "react";
import Layout from "../Component/Layout";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "923008440777"; // apna WhatsApp number, country code ke sath, + nahi

    const message = encodeURIComponent(
      `Hello A.I.S Law Associates,%0A%0A` +
      `Name: ${formData.name}%0A` +
      `Email: ${formData.email}%0A%0A` +
      `Message:%0A${formData.message}`
    );

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

    // WhatsApp open
    window.open(whatsappURL, "_blank");

    // ✅ Reset form after sending
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <Layout>
      <div className="bg-amber-500 min-h-screen">

        {/* Hero / Carousel */}
        <div className="relative h-56 w-full">
          <img
            src="cc.jpg"
            alt="Contact"
            className="absolute inset-0 w-full h-full object-cover blur-sm"
          />
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <h1 className="text-4xl font-bold text-amber-500">CONTACT US</h1>
            <p className="text-amber-300 mt-2">Your Case, Our Commitment</p>
          </div>
        </div>

        {/* Form & Contact Info */}
        <div className="container mx-auto px-4 md:px-8 -mt-16 relative z-20">
          <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 grid md:grid-cols-2 gap-8">

            {/* Left: WhatsApp Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                />

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                />

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                >
                  Send via WhatsApp
                </button>
              </form>

              <p className="text-sm text-gray-500 mt-4 text-center">
                WhatsApp will open with your message ready to send.
              </p>
            </div>

            {/* Right: Contact Info */}
            <div className="space-y-6 bg-amber-400 p-6 rounded-lg text-white">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-gray-800">📞 Phone</h3>
                <p className="text-gray-600">0300-9411228</p>
                <p className="text-gray-600">0300-8440777</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-gray-800">✉️ Email</h3>
                <p className="text-gray-600">almas_ch@yahoo.com</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold text-gray-800">📍 Address</h3>
                <p className="text-gray-600">
                  First Floor, 5 Turner Rd,<br />
                  Behind High Court Mosque,<br />
                  Mozang Chungi, Lahore
                </p>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-bold text-green-700">💬 Fastest Response</h3>
                <p className="text-green-600 text-sm mt-1">
                  For quick response, contact us on WhatsApp.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
};

export default Contact;
