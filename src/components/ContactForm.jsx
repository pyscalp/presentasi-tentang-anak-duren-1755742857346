import React from 'react';
import { useForm } from 'react-hook-form';
import Button from './Button';
import FormField from './FormField'; // Assuming FormField is a reusable input component

/**
 * Contact form component using React Hook Form.
 * @returns {JSX.Element}
 */
const ContactForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-2xl font-semibold text-neutral mb-4">Kirim Pesan kepada Kami</h3>

      <FormField
        label="Nama Lengkap"
        type="text"
        id="name"
        placeholder="Nama Anda"
        {...register('name', { required: 'Nama lengkap wajib diisi' })}
        error={errors.name?.message}
      />

      <FormField
        label="Email"
        type="email"
        id="email"
        placeholder="email@contoh.com"
        {...register('email', {
          required: 'Email wajib diisi',
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
            message: 'Format email tidak valid',
          },
        })}
        error={errors.email?.message}
      />

      <FormField
        label="Subjek"
        type="text"
        id="subject"
        placeholder="Subjek pesan Anda"
        {...register('subject', { required: 'Subjek wajib diisi' })}
        error={errors.subject?.message}
      />

      <FormField
        label="Pesan Anda"
        type="textarea"
        id="message"
        placeholder="Tulis pesan Anda di sini..."
        rows={5}
        {...register('message', { required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } })}
        error={errors.message?.message}
      />

      <Button type="submit" className="w-full">
        Kirim Pesan
      </Button>
    </form>
  );
};

export default ContactForm;