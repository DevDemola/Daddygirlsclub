import html from './ContactPage.html?raw';
import StaticPage from '../components/StaticPage';

export default function ContactPage() {
  const onMount = () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const onSubmit = (event) => {
      event.preventDefault();
      let valid = true;
      const fields = [
        ['contact-name', 'contact-name-error'],
        ['contact-email', 'contact-email-error'],
        ['contact-message', 'contact-message-error'],
      ];
      fields.forEach(([fieldId, errorId]) => {
        const field = document.getElementById(fieldId);
        const error = document.getElementById(errorId);
        const empty = !field.value.trim();
        if (empty) valid = false;
        if (error) error.hidden = !empty;
      });
      if (valid) {
        const success = document.getElementById('contact-success');
        if (success) success.hidden = false;
        form.reset();
      }
    };

    form.addEventListener('submit', onSubmit);
    return () => form.removeEventListener('submit', onSubmit);
  };

  return <StaticPage html={html} onMount={onMount} />;
}
