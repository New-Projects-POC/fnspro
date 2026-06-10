import React from 'react';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/918600143232"
      target="_blank"
      rel="noreferrer"
      className="whatsapp-chat-btn"
      aria-label="Chat on WhatsApp"
    >
      <i className="bi bi-whatsapp" style={{ fontSize: '22px' }}></i>
      <span>Chat with us</span>
      <span className="wave-hand">👋</span>
    </a>
  );
}
