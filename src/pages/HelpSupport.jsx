import {
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const faqs = [
  {
    question: "How do I book a parking slot?",
    answer:
      "Go to Find Parking, select a parking location, choose your date and time, select an available slot, and complete the booking payment.",
  },
  {
    question: "How can I see my booking?",
    answer:
      "Open My Bookings from the sidebar to view your active, completed and cancelled bookings.",
  },
  {
    question: "Can I cancel my booking?",
    answer:
      "Yes. Open the booking from My Bookings and use the cancellation option if the booking is eligible for cancellation.",
  },
  {
    question: "Where can I find my booking QR code?",
    answer:
      "Open your booking details from My Bookings. Your booking QR code will be displayed there.",
  },
  {
    question: "How do I add my vehicle?",
    answer:
      "Open My Vehicles from the sidebar and click Add Vehicle. Enter your vehicle information and save it.",
  },
];

function HelpSupport() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="dashboard-page help-page">
      <div className="page-header help-header">
        <div>
          <p className="eyebrow">SUPPORT</p>

          <h1>Help & Support</h1>

          <p>
            Find answers to common questions or contact
            our support team.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="secondary-btn"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </div>

      <div className="support-grid">
        <div className="support-card">
          <div className="support-card-icon">
            <MessageCircle size={23} />
          </div>

          <div>
            <h2>Live Support</h2>

            <p>
              Need quick help? Contact our support team.
            </p>

            <button
              type="button"
              className="support-link-btn"
            >
              Start a Conversation
            </button>
          </div>
        </div>

        <div className="support-card">
          <div className="support-card-icon">
            <Mail size={23} />
          </div>

          <div>
            <h2>Email Support</h2>

            <p>
              Send us your question and we will get back
              to you.
            </p>

            <button
              type="button"
              className="support-link-btn"
            >
              support@smartpark.com
            </button>
          </div>
        </div>

        <div className="support-card">
          <div className="support-card-icon">
            <Phone size={23} />
          </div>

          <div>
            <h2>Phone Support</h2>

            <p>
              Talk directly with our support team.
            </p>

            <button
              type="button"
              className="support-link-btn"
            >
              +91 98765 43210
            </button>
          </div>
        </div>
      </div>

      <section className="faq-card">
        <div className="faq-header">
          <div className="faq-main-icon">
            <HelpCircle size={22} />
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>

            <p>
              Find quick answers to common questions.
            </p>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                className={`faq-item ${
                  isOpen ? "open" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>

                  <ChevronDown
                    size={18}
                    className={
                      isOpen ? "faq-arrow-open" : ""
                    }
                  />
                </button>

                {isOpen && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="help-bottom-card">
        <div>
          <h2>Still need help?</h2>

          <p>
            Our support team is ready to help you with
            your parking bookings.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
        >
          <MessageCircle size={17} />
          Contact Support
        </button>
      </div>
    </div>
  );
}

export default HelpSupport;