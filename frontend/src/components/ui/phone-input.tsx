"use client";

import {
  useId,
  type FocusEventHandler,
  type Ref,
  type ForwardRefExoticComponent,
  type RefAttributes,
  type InputHTMLAttributes,
} from "react";
import InternationalPhoneInput, {
  getCountryCallingCode,
  type Country,
  type Value,
  type Props,
} from "react-phone-number-input";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import styles from "./phone-input.module.css";

// The library forwards its ref to the native input; its declarations use a class type.
const PhoneField =
  InternationalPhoneInput as unknown as ForwardRefExoticComponent<
    Props<InputHTMLAttributes<HTMLInputElement>> &
      RefAttributes<HTMLInputElement>
  >;

type CountrySelectProps = {
  value?: Country;
  onChange: (value?: Country) => void;
  options: { value?: Country; label: string; divider?: boolean }[];
  onFocus?: FocusEventHandler<HTMLSelectElement>;
  onBlur?: FocusEventHandler<HTMLSelectElement>;
  disabled?: boolean;
  readOnly?: boolean;
  "aria-describedby"?: string;
};

function CountrySelect({
  value,
  onChange,
  options,
  onFocus,
  onBlur,
  disabled,
  readOnly,
  "aria-describedby": description,
}: CountrySelectProps) {
  return (
    <div className={styles.country}>
      <span aria-hidden="true">
        {value || "Intl"} {value ? `+${getCountryCallingCode(value)}` : "+"}
        <span className={styles.chevron}>⌄</span>
      </span>
      <select
        aria-label="Phone country code"
        aria-describedby={description}
        autoComplete="tel-country-code"
        value={value || ""}
        onChange={(event) =>
          onChange((event.target.value || undefined) as Country | undefined)
        }
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled || readOnly}
      >
        {options
          .filter((option) => !option.divider)
          .map((option) => (
            <option
              key={option.value || "international"}
              value={option.value || ""}
            >
              {option.label}
              {option.value ? ` (+${getCountryCallingCode(option.value)})` : ""}
            </option>
          ))}
      </select>
    </div>
  );
}

interface PhoneInputProps {
  label: string;
  name: string;
  value?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  ref?: Ref<HTMLInputElement>;
  error?: string;
  disabled?: boolean;
}

export function PhoneInput({
  label,
  name,
  value,
  onChange,
  onBlur,
  ref,
  error,
  disabled,
}: PhoneInputProps) {
  const id = useId();
  const description = error ? `${id}-error` : undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <PhoneField
        id={id}
        name={name}
        ref={ref}
        defaultCountry="IN"
        addInternationalOption={false}
        countrySelectComponent={CountrySelect}
        countrySelectProps={{ "aria-describedby": description }}
        international={false}
        value={(value || undefined) as Value | undefined}
        onChange={(number) => onChange(number || "")}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData("text").trim();
          if (!pasted.startsWith("+")) return;
          const parsed = parsePhoneNumberFromString(pasted);
          if (parsed?.country && parsed.isPossible()) {
            event.preventDefault();
            onChange(parsed.number);
          }
        }}
        onBlur={onBlur}
        disabled={disabled}
        placeholder="Mobile number"
        autoComplete="tel-national"
        aria-invalid={!!error}
        aria-describedby={description}
        className={styles.control}
        containerComponentProps={{ "data-invalid": !!error }}
      />
      {error && (
        <p id={description} role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
