import { useState } from "react";

function FormSection({
  fields, // array of field configs
  onSubmit, // callback when form passes validation
  submitLabel, // submit button
  cancelHandler, // optional cancel button handler
  cancelLabel, // optional cancel text
  containerClass, // optional class for the form
}) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    fields.forEach((field) => {
      if (field.required && !field.value.trim()) {
        newErrors[field.name] = `${field.label || field.name} is required`;
      }
      if (field.minLength && field.value.length < field.minLength) {
        newErrors[field.name] = `${
          field.label || field.name
        } must be at least ${field.minLength} characters in length`;
      }
      if (field.maxLength && field.value.length > field.maxLength) {
        newErrors[field.name] = `${
          field.label || field.name
        } must be less than ${field.maxLength} characters`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setErrors({});
      onSubmit(e);
    }
  };

  return (
    <form
      className={containerClass || "flex flex-col my-5 gap-2 items-center"}
      onSubmit={handleSubmit}
    >
      {fields.map((field) => {
        const commonProps = {
          key: field.name,
          name: field.name,
          value: field.value,
          onChange: field.onChange,
          className: field.className || "",
        };

        return (
          <div key={field.name} className="flex flex-col w-full">
            {field.type === "select" ? (
              <select {...commonProps}>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea {...commonProps} placeholder={field.placeholder} />
            ) : (
              <input
                {...commonProps}
                type={field.type}
                placeholder={field.placeholder}
              />
            )}

            {errors[field.name] && (
              <small style={{ color: "red" }}>{errors[field.name]}</small>
            )}
          </div>
        );
      })}

    <div className="proj-submit-btn task-submit-btn">
        <input type="submit" value={submitLabel} />
    </div>
      

      {cancelHandler && (
        <button
          type="button"
          onClick={cancelHandler}
          style={{ background: "none" }}
        >
          {cancelLabel || "Cancel"}
        </button>
      )}
    </form>
  );
}

export default FormSection;
