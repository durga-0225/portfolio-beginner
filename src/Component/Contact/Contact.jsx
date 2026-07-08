import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Enter your name"
        />

        <input
          type="email"
          placeholder="Enter your email"
        />

        <textarea
          rows="5"
          placeholder="Enter your message"
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;