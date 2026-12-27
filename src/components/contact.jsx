
import { useState } from "react";

function Contact({ theme }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your form has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }
  }

  const inputStyle = `w-full p-3 rounded-lg border outline-none ${
    theme === "dark"
      ? "bg-slate-800 border-slate-700 text-white"
      : "bg-white border-slate-300 text-slate-900"
  }`;

  return (
    <section
      id="contact"
      className={`py-20 px-8 md:px-20 ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl font-bold mb-4 text-center">
          Get In Touch
        </h2>

        <p className="text-center mb-8">
          Have a project idea or collaboration opportunity?
          Feel free to connect with me.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={inputStyle}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className={inputStyle}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Your Message (minimum 20 characters)"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className={inputStyle}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Submit Message
          </button>

          {success && (
            <p className="text-green-500 font-semibold">
              {success}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contact;
