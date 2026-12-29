import { useRef, useState } from 'react';
import { fieldError, filterFieldInput } from './formValidation.js';
import styles from './useFormValidation.module.css';

export function useFormValidation() {
  const [errors, setErrors] = useState({});
  const composing = useRef(new WeakSet());

  function updateError(control) {
    if (!control.id || !control.validity) return;
    const message = fieldError(control);
    const id = control.id;
    setErrors(previous => previous[id] === message ? previous : { ...previous, [id]: message });
  }

  function filterInput(control) {
    const kind = control.dataset?.validation;
    if (!kind) return;
    const source = control.value;
    const filtered = filterFieldInput(source, kind);
    if (source === filtered) return;

    const { selectionStart, selectionEnd, selectionDirection } = control;
    control.value = filtered;
    if (selectionStart !== null && selectionEnd !== null) {
      control.setSelectionRange(
        filterFieldInput(source.slice(0, selectionStart), kind).length,
        filterFieldInput(source.slice(0, selectionEnd), kind).length,
        selectionDirection,
      );
    }
  }

  function handleEdit(event) {
    const control = event.target;
    if (event.nativeEvent.isComposing || composing.current.has(control)) return;
    filterInput(control);
    if (errors[control.id]) updateError(control);
  }

  function field(id, kind, describedBy) {
    const invalid = Boolean(errors[id]);
    return {
      id,
      'data-validation': kind,
      'aria-invalid': invalid || undefined,
      'aria-describedby': [describedBy, invalid && `${id}-error`].filter(Boolean).join(' ') || undefined,
      ...(kind === 'email' ? { type: 'text', inputMode: 'email' } : {}),
      ...(kind === 'indian-mobile' ? { type: 'tel', inputMode: 'numeric' } : {}),
    };
  }

  function error(id, className = styles.error) {
    if (!errors[id]) return null;
    return <span className={className} id={`${id}-error`} role="alert">{errors[id]}</span>;
  }

  function formProps(onValidSubmit) {
    return {
      noValidate: true,
      onInputCapture: handleEdit,
      onChangeCapture: handleEdit,
      onBlurCapture: event => {
        if (!composing.current.has(event.target)) updateError(event.target);
      },
      onCompositionStartCapture: event => composing.current.add(event.target),
      onCompositionEndCapture: event => {
        composing.current.delete(event.target);
        filterInput(event.target);
        if (errors[event.target.id]) updateError(event.target);
      },
      onSubmit: event => {
        const nextErrors = {};
        let firstInvalid;
        for (const control of event.currentTarget.elements) {
          if (!control.id || !control.validity) continue;
          const message = fieldError(control);
          if (message) {
            nextErrors[control.id] = message;
            firstInvalid ??= control;
          }
        }
        setErrors(nextErrors);
        if (firstInvalid) {
          event.preventDefault();
          firstInvalid.focus();
          return;
        }
        onValidSubmit(event);
      },
    };
  }

  return { field, error, formProps };
}
