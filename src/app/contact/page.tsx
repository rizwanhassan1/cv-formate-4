"use client";

const Contact = () => {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold border-b pb-2">Contact Me</h2>
      <p>You can reach out via the form below:</p>

      <form className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
