import { useState, type FormEvent } from "react";
import ModalComponent from "../ModalComponent";
import { isEmail } from "../../tools/isEmail";
import { isValidCountry, validCountries } from "../../tools/isValidCountry";
import toast from "react-hot-toast";

interface FormItems {
  onClose: () => void;
}

export default function InvitationForm({ onClose }: FormItems) {
  const [formItems, setFormItems] = useState({
    name: {
      value: "",
      error: false,
    },
    email: {
      value: "",
      error: false,
    },
    country: {
      value: "",
      error: false,
    },
  });

  function handleFormChange(item: keyof typeof formItems, value: string) {
    setFormItems((prev) => {
      return { ...prev, [item]: { error: false, value: value } };
    });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nameError = formItems.name.value.trim() === "";
    const emailError = !isEmail(formItems.email.value);
    const countryError = !isValidCountry(formItems.country.value);

    setFormItems((prev) => {
      return {
        name: { error: nameError, value: prev.name.value },
        email: { error: emailError, value: prev.email.value },
        country: { error: countryError, value: prev.country.value },
      };
    });

    if (nameError || emailError || countryError) return;

    toast.success("Demo: Everything is correct. But nothing to show", {
      duration: 3000,
    });

    onClose();
  }

  return (
    <ModalComponent close={onClose} isFilter={false}>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex gap-6 flex-col justify-center text-main font-body tracking-widest font-extralight m-8"
      >
        <div className="flex flex-col gap-1 justify-center">
          <label htmlFor="name">Name</label>
          <input
            required
            onChange={(e) => handleFormChange("name", e.target.value)}
            value={formItems.name.value}
            id="name"
            type="text"
            placeholder="Example: John"
            aria-invalid={formItems.name.error}
            aria-describedby={formItems.name.error ? "name-error" : undefined}
            className="bg-bg2 text-main  placeholder:text-muted placeholder:tracking-wider placeholder:text-[.7em] md:placeholder:text-[.9em] py-3 border border-border rounded-sm px-2  focus:text-main focus:border-main focus:outline-none focus:ring-0"
          />
          {formItems.name.error && (
            <p id="name-error" role="alert" className="text-red-400">
              Enter a valid Name
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1  justify-center">
          <label htmlFor="email">Email</label>
          <input
            required
            onChange={(e) => handleFormChange("email", e.target.value)}
            value={formItems.email.value}
            id="email"
            type="email"
            aria-invalid={formItems.email.error}
            aria-describedby={formItems.email.error ? "email-error" : undefined}
            placeholder="example@example.com"
            className="bg-bg2 text-main  placeholder:text-muted placeholder:tracking-wider placeholder:text-[.7em] md:placeholder:text-[.9em] py-3 border border-border rounded-sm px-2  focus:text-main focus:border-main focus:outline-none focus:ring-0"
          />
          {formItems.email.error && (
            <p id="email-error" role="alert" className="text-red-400">
              Enter a valid Email
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1  justify-center">
          <label htmlFor="country">Country</label>
          <select
            required
            onChange={(e) => handleFormChange("country", e.target.value)}
            value={formItems.country.value}
            id="country"
            aria-invalid={formItems.country.error}
            aria-describedby={
              formItems.country.error ? "country-error" : undefined
            }
            className="bg-bg2 text-main py-3 border border-border rounded-sm px-2  focus:border-main focus:outline-none focus:ring-0"
          >
            <option value="" disabled>
              Select a country
            </option>
            {validCountries.map((item) => (
              <option key={item.value} value={item.value}>
                {item.name}
              </option>
            ))}
          </select>
          {formItems.country.error && (
            <p id="country-error" role="alert" className="text-red-400">
              Select a country from list above
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1  justify-center">
          <button
            className="hover:bg-transparent hover:text-main cursor-pointer text-main2 border-none md:border border-3 px-6 py-3 md:px-8  tracking-[0.2rem] md:tracking-[0.5rem] text-xs sm:text-sm md:text-[1.2rem] font-light bg-surface2 "
            type="submit"
          >
            Submit
          </button>
        </div>
      </form>
    </ModalComponent>
  );
}
