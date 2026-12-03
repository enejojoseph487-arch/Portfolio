import emailjs from "@emailjs/browser";
import { useState, useRef, useEffect } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState("");
  const submitting = useRef(false);

  useEffect(() => {
    if (!status) return;

    const timer = setTimeout(() => {
      setStatus("");
    }, 5000);

    return () => clearTimeout(timer);
  }, [status]);

  const validateForm = () => {
    const name = formData.from_name.trim();
    const email = formData.from_email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      return "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address.";
    }

    if (subject.length < 3) {
      return "Please enter a subject.";
    }

    if (message.length < 10) {
      return "Your message must contain at least 10 characters.";
    }

    return "";
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting.current) return;

    // Check form information
    const error = validateForm();

    if (error) {
      setValidationError(error);
      setStatus("");
      return;
    }

    setValidationError("");
    submitting.current = true;
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus("success");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Email error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
      submitting.current = false;
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-heading">
        <p className="section-label">GET IN TOUCH</p>
        <h2>
          Let's Work <span>Together</span>
        </h2>
        <p>
          Have a project, opportunity or question? I'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's talk about your next project.</h3>

          <p>
            I'm open to opportunities where I can contribute, learn and grow as
            a frontend developer.
          </p>

          <div className="contact-detail">
            <span>Email</span>
            <p>enejojoseph487@gmail.com</p>
          </div>

          <div className="contact-detail">
            <span>Location</span>
            <p>Nigeria</p>
          </div>
          <div className="contact-detail">
            <span>WhatsApp</span>

            <a
              href="https://wa.me/2349151529209?text=Hello%20Joseph,%20I%20visited%20your%20portfolio."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat with me on WhatsApp ↗
            </a>
            <br />
            <br />
            <span>Phone Number</span>
            <p>+234 707 113 0051 </p>
          </div>

          <div className="social-links">
            <h4>Connect with me</h4>

            <div className="social-icons">
              <a
                href="https://github.com/enejojoseph487-arch
"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
              >
                <i className="fa-brands fa-github"></i>
              </a>

              <a
                href="https://linkedin.com/in/enejo-joseph-6b22363b7/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
              >
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            value={formData.from_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            value={formData.from_email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            maxLength={1000}
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <div
            className={`character-counter ${
              formData.message.length >= 1000
                ? "limit-reached"
                : formData.message.length >= 800
                  ? "limit-warning"
                  : ""
            }`}
          >
            <span>Minimum 10 characters</span>

            <span>{formData.message.length} / 1000</span>
          </div>

          {validationError && (
            <p className="form-message error-message">{validationError}</p>
          )}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Sending...
              </>
            ) : (
              "Send Message ↗"
            )}
          </button>

          {status === "success" && (
            <p className="form-message success-message">
              ✓ Message sent successfully! I'll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="form-message error-message">
              ✕ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
