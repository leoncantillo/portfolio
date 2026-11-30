import { useState } from 'react';
import Layout from '../components/Layout';
import '../styles/section_contact.scss';

const EMAIL = 'leonjob13@gmail.com';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const returnUrl = typeof window === 'undefined'
    ? ''
    : `${window.location.origin}${window.location.pathname}#contact`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: si el navegador bloquea clipboard, el usuario aún tiene el enlace mailto
    }
  };

  return (
    <Layout className="contact" id="contact">
      <h2 className="contact__title">Contáctame</h2>
      <div className="contact__direct">
        <a className="contact__mailto button-2" href={`mailto:${EMAIL}`}>
          <i className="fa-solid fa-envelope"></i> {EMAIL}
        </a>
        <button type="button" className="contact__copy button-2" onClick={handleCopyEmail}>
          <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`}></i>{' '}
          {copied ? '¡Correo copiado!' : 'Copiar correo'}
        </button>
      </div>
      <form className="contact__form" action={`https://formsubmit.co/${EMAIL}`} method="POST">
        <label className="visually-hidden" htmlFor="contact-name">Tu nombre</label>
        <input className="contact__input" id="contact-name" name="name" type="text" autoComplete="name" placeholder="Tu nombre *" required />
        <label className="visually-hidden" htmlFor="contact-email">Tu email</label>
        <input className="contact__input" id="contact-email" name="email" required type="email" autoComplete="email" placeholder="Tu email *" />
        <label className="visually-hidden" htmlFor="contact-message">Tu mensaje</label>
        <textarea className="contact__textarea" id="contact-message" name="message" rows={5} required placeholder="Tu mensaje *"></textarea>
        <input className="contact__honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <input type="hidden" name="_subject" value="Nuevo mensaje desde el portafolio" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={returnUrl} />
        <input
          type="hidden"
          name="_autoresponse"
          value="¡Hola! He recibido tu mensaje. Gracias por contactarme; te responderé lo antes posible. — León Cantillo"
        />
        <button className="contact__button" type="submit">Enviar mensaje</button>
      </form>
    </Layout>
  );
};

export default Contact;
