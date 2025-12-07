// src/components/Radio/Radio.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import {
  Radio as MUIRadio,
  RadioGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
} from "@mui/material";
import TextErrors from "../TextErrors/TextErrors";

const Radio = ({ label, options, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          const showError = !!error;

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

                <RadioGroup row {...field}>
                  {options.map((opt) => (
                    <FormControlLabel
                      key={opt.value}
                      value={opt.value}
                      control={<MUIRadio {...rest} />}
                      label={opt.key}
                    />
                  ))}
                </RadioGroup>
              </FormControl>

              {showError && <TextErrors>{error.message}</TextErrors>}
            </>
          );
        }}
      />
    </div>
  );
};

export default Radio;
