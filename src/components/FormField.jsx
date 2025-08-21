import React from 'react';
import { cn } from '../utils/cn';

/**
 * Reusable form field component for input and textarea.
 * @param {object} props - Component props.
 * @param {string} props.label - Label for the input field.
 * @param {'text' | 'email' | 'password' | 'number' | 'textarea'} props.type - Type of the input field.
 * @param {string} props.id - Unique ID for the input.
 * @param {string} [props.placeholder=''] - Placeholder text.
 * @param {string} [props.error=''] - Error message to display.
 * @param {number} [props.rows] - Number of rows for textarea.
 * @param {object} [props.register] - React Hook Form register function.
 * @returns {JSX.Element}
 */
const FormField = React.forwardRef(({ label, type, id, placeholder = '', error = '', rows, ...rest }, ref) => {
  const inputClasses = cn(
    'mt-1 block w-full px-4 py-2 border rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm',
    error ? 'border-red-500' : 'border-gray-300'
  );

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-neutral">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          rows={rows}
          placeholder={placeholder}
          className={inputClasses}
          ref={ref}
          {...rest}
        ></textarea>
      ) : (
        <input
          type={type}
          id={id}
          name={id}
          placeholder={placeholder}
          className={inputClasses}
          ref={ref}
          {...rest}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

FormField.displayName = 'FormField'; // Add display name for forwardRef

export default FormField;