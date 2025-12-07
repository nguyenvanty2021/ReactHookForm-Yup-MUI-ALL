// src/components/Checkbox/Checkbox.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import {
  Checkbox as MUICheckbox,
  FormControl,
  FormGroup,
  FormControlLabel,
  FormLabel,
} from "@mui/material";
import TextErrors from "../TextErrors/TextErrors";

const Checkbox = ({ label, options, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      <Controller
        name={name}
        control={control}
        defaultValue={[]}
        render={({ field, fieldState: { error } }) => {
          const value = Array.isArray(field.value) ? field.value : [];
          const showError = !!error;

          const handleChange = (optionValue) => (e) => {
            let newValue;
            if (e.target.checked) newValue = [...value, optionValue];
            else newValue = value.filter((v) => v !== optionValue);
            field.onChange(newValue);
          };

          return (
            <>
              <FormControl
                component="fieldset"
                error={showError}
                sx={{ mt: 2 }}
              >
                <FormLabel
                  sx={{ color: showError ? "error.main" : "text.primary" }}
                >
                  {label}
                </FormLabel>

                <FormGroup>
                  {options.map((opt) => (
                    <FormControlLabel
                      key={opt.value}
                      control={
                        <MUICheckbox
                          {...rest}
                          checked={value.includes(opt.value)}
                          onChange={handleChange(opt.value)}
                        />
                      }
                      label={opt.key}
                    />
                  ))}
                </FormGroup>
              </FormControl>

              {showError && <TextErrors>{error.message}</TextErrors>}
            </>
          );
        }}
      />
    </div>
  );
};

export default Checkbox;
