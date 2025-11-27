import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import '../styles/InfoPage.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'What is DreamDecors?',
          a: 'DreamDecors is a comprehensive platform for discovering events and purchasing event-related products. We connect event organizers with attendees and provide all necessary supplies for successful events.'
        },
        {
          q: 'How do I create an account?',
          a: 'Click on the "Register" button in the top navigation, fill in your details including name, email, and password, and submit the form. You will receive a confirmation email upon successful registration.'
        },
        {
          q: 'Is registration mandatory?',
          a: 'Registration is required to book events, purchase products, and access your order history. However, you can browse events and products without an account.'
        }
      ]
    },
    {
      category: 'Events',
      questions: [
        {
          q: 'How do I book an event?',
          a: 'Browse our events page, select the event you want to attend, choose the number of tickets, and click "Add to Cart". Proceed to checkout to complete your booking.'
        },
        {
          q: 'Can I cancel my event booking?',
          a: 'Yes, you can cancel your booking up to 48 hours before the event start time. Cancellation requests can be made through your account dashboard or by contacting support.'
        },
        {
          q: 'Will I receive event tickets?',
          a: 'Yes, e-tickets will be sent to your registered email address immediately after payment confirmation. You can also download them from your account dashboard.'
        },
        {
          q: 'What if an event is cancelled?',
          a: 'If an event is cancelled by the organizer, you will receive a full refund within 7-10 business days. We will notify you via email and SMS.'
        }
      ]
    },
    {
      category: 'Products & Orders',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'Browse our products, add items to your cart, proceed to checkout, fill in shipping details, and complete the payment to place your order.'
        },
        {
          q: 'What payment methods do you accept?',
          a: 'Currently, we accept Cash on Delivery (COD) for all orders. Additional payment methods including cards and UPI will be available soon.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order is shipped, you will receive a tracking number via email and SMS. You can track your order from the "My Orders" section in your account.'
        },
        {
          q: 'Can I modify my order after placing it?',
          a: 'Orders can be modified within 2 hours of placement. Please contact our support team immediately for any changes.'
        }
      ]
    },
    {
      category: 'Shipping & Delivery',
      questions: [
        {
          q: 'What are the delivery charges?',
          a: 'Standard delivery is free for orders above ₹1000. For orders below ₹1000, a flat shipping charge of ₹50 applies. Express delivery costs an additional ₹100.'
        },
        {
          q: 'How long does delivery take?',
          a: 'Standard delivery takes 5-7 business days. Express delivery takes 2-3 business days. Same-day delivery is available in select cities.'
        },
        {
          q: 'Do you deliver to my area?',
          a: 'We deliver to most locations across India. Enter your pincode at checkout to check if we deliver to your area.'
        }
      ]
    },
    {
      category: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We accept returns within 7 days of delivery for unused products in original packaging. Some items like customized products are non-returnable.'
        },
        {
          q: 'How do I initiate a return?',
          a: 'Go to "My Orders", select the order you want to return, click on "Return Item", and follow the instructions. Our team will contact you within 24 hours.'
        },
        {
          q: 'When will I receive my refund?',
          a: 'Refunds are processed within 7-10 business days after we receive the returned item. The amount will be credited to your original payment method.'
        },
        {
          q: 'What items cannot be returned?',
          a: 'Event tickets, customized products, perishable items, and products on sale/clearance are non-returnable.'
        }
      ]
    },
    {
      category: 'Account & Security',
      questions: [
        {
          q: 'How do I reset my password?',
          a: 'Click on "Forgot Password" on the login page, enter your registered email, and follow the instructions sent to your email to reset your password.'
        },
        {
          q: 'Is my personal information secure?',
          a: 'Yes, we use industry-standard encryption to protect your personal and payment information. We do not share your data with third parties without consent.'
        },
        {
          q: 'How do I update my profile information?',
          a: 'Log in to your account, go to "My Profile", update your information, and click "Save Changes".'
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="info-page">
      <section className="info-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our services</p>
        </div>
      </section>

      <section className="faq-content">
        <div className="container">
          <div className="faq-categories">
            {faqs.map((category, catIndex) => (
              <div key={catIndex} className="faq-category">
                <h2 className="category-title">{category.category}</h2>
                <div className="faq-list">
                  {category.questions.map((faq, qIndex) => {
                    const index = `${catIndex}-${qIndex}`;
                    const isActive = activeIndex === index;
                    
                    return (
                      <div key={qIndex} className={`faq-item ${isActive ? 'active' : ''}`}>
                        <button
                          className="faq-question"
                          onClick={() => toggleFAQ(catIndex, qIndex)}
                        >
                          <span>{faq.q}</span>
                          {isActive ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                        {isActive && (
                          <div className="faq-answer">
                            <p>{faq.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="faq-contact">
            <h3>Still have questions?</h3>
            <p>Can't find the answer you're looking for? Our support team is here to help!</p>
            <a href="/contact" className="btn btn-primary">Contact Support</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
