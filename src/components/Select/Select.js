// src/components/Select/Select.js
import { useFormContext, Controller } from "react-hook-form";
import {
  Select as MUISelect,
  MenuItem,
  FormControl,
  FormLabel,
} from "@mui/material";
import TextErrors from "../TextErrors/TextErrors";

const Select1 = ({ label, name, options, placeholder, ...rest }) => {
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
              <FormControl fullWidth error={showError}>
                <FormLabel
                  sx={{ color: showError ? "error.main" : "text.primary" }}
                >
                  {label}
                </FormLabel>

                <MUISelect
                  id={name}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  onBlur={field.onBlur}
                  displayEmpty
                  sx={
                    showError
                      ? {
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "error.main",
                          },
                          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                            borderColor: "error.main",
                          },
                        }
                      : {}
                  }
                  {...rest}
                >
                  <MenuItem value="">
                    <em>{placeholder || "Choose select 1"}</em>
                  </MenuItem>

                  {options.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.key}
                    </MenuItem>
                  ))}
                </MUISelect>
              </FormControl>

              {showError && <TextErrors>{error.message}</TextErrors>}
            </>
          );
        }}
      />
    </div>
  );
};

export default Select1;
