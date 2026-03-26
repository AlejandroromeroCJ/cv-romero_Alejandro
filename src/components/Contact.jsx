import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const initialValues = {
    name: "",
    email: "",
    message: "",
    website: "",
  };

  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    type: "",
    message: "",
  });

  const startedAtRef = useRef(Date.now());
  const toastTimerRef = useRef(null);

  const showToast = (type, message) => {
    setToast({
      show: true,
      type,
      message,
    });

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast({
        show: false,
        type: "",
        message: "",
      });
    }, 3500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const validate = (values) => {
    const newErrors = {};

    const cleanName = values.name.trim();
    const cleanEmail = values.email.trim();

    if (!cleanName) {
      newErrors.name = "Por favor, ingresá tu nombre.";
    } else if (cleanName.length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres.";
    } else if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(cleanName)) {
      newErrors.name = "El nombre solo puede contener letras y espacios.";
    }

    if (!cleanEmail) {
      newErrors.email = "Por favor, ingresá tu email.";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(cleanEmail)) {
      newErrors.email = "Ingresá un email válido.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const validationErrors = validate(formData);
    setErrors(validationErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    setTouched({
      name: true,
      email: true,
      website: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      showToast("error", "Revisá los campos marcados.");
      return;
    }

    if (formData.website.trim() !== "") {
      showToast("error", "Spam detectado.");
      return;
    }

    const secondsOnPage = (Date.now() - startedAtRef.current) / 1000;
    if (secondsOnPage < 4) {
      showToast("error", "Esperá unos segundos antes de enviar el formulario.");
      return;
    }

    setIsSending(true);

    try {
      await emailjs.send(
        "service_ibepf4y",
        "template_p5kr3ka",
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
          sent_at: new Date().toLocaleString("es-AR"),
        },
        "1OfEpPLeHqQe8iRUn",
      );

      setFormData(initialValues);
      setErrors({});
      setTouched({});
      setIsSent(true);
      startedAtRef.current = Date.now();
    } catch (error) {
      showToast("error", "No se pudo enviar el mensaje. Intentá otra vez.");
    } finally {
      setIsSending(false);
    }
  };

  const handleResetForm = () => {
    setIsSent(false);
    setFormData(initialValues);
    setErrors({});
    setTouched({});
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2>
          HABLEMOS <span className="accent-text">UN POCO</span>
        </h2>

        <div className={`contact-flip-wrapper ${isSent ? "sent" : ""}`}>
          <div className="contact-flip-inner">
            <div className="contact-face contact-front">
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                  className="honeypot"
                  aria-hidden="true"
                /> */}

                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="TU NOMBRE"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={errors.name && touched.name ? "input-error" : ""}
                    required
                  />
                  {errors.name && touched.name && (
                    <p className="field-error">{errors.name}</p>
                  )}
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="TU EMAIL"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={
                      errors.email && touched.email ? "input-error" : ""
                    }
                    required
                  />
                  {errors.email && touched.email && (
                    <p className="field-error">{errors.email}</p>
                  )}
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="ESCRIBE TU MENSAJE"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                  />
                  <div className="message-meta">
                    <span className="char-count">
                      {formData.message.length}/1000
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`submit-btn ${isSending ? "is-loading" : ""}`}
                  disabled={isSending}
                >
                  {isSending ? (
                    <span className="btn-loading">
                      <span className="spinner"></span>
                      ENVIANDO...
                    </span>
                  ) : (
                    "ENVIAR MENSAJE"
                  )}
                </button>
              </form>
            </div>

            <div className="contact-face contact-back">
              <div className="success-face">
                <span className="success-icon">✓</span>
                <h3>¡MENSAJE ENVIADO!</h3>
                <p>
                  Gracias por contactarte conmigo.
                  <br />
                  Te responderé lo antes posible.
                </p>

                <button
                  type="button"
                  className="submit-btn success-reset-btn"
                  onClick={handleResetForm}
                >
                  VOLVER A ENVIAR
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`toast toast-${toast.type} ${toast.show ? "show" : ""}`}>
        {toast.message}
      </div>
    </section>
  );
};

export default Contact;
