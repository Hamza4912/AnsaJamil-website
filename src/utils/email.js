export const EMAIL = "ansajamil420@gmail.com";

export const gmailComposeLink = (subject, body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
