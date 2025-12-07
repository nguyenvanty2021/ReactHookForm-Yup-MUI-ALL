// src/components/DatePickerUI/DatePickerUI.js
import { useFormContext, Controller } from "react-hook-form";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import ClearIcon from "@mui/icons-material/Clear";
import { FormControl, FormLabel } from "@mui/material";
import TextErrors from "../TextErrors/TextErrors";

const DatePickerUI = ({ label, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div style={{ marginTop: 10 }}>
        <Controller
          name={name}
          control={control}
          defaultValue={null}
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

                  <DatePicker
                    value={field.value || null}
                    onChange={(newValue) => field.onChange(newValue)}
                    inputFormat="DD/MM/YYYY"
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        error={showError}
                        helperText=""
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <InputAdornment position="end">
                              {field.value && (
                                <IconButton
                                  size="small"
                                  onClick={() => field.onChange(null)}
                                >
                                  <ClearIcon fontSize="small" />
                                </IconButton>
                              )}
                              {params.InputProps?.endAdornment}
                            </InputAdornment>
                          ),
                        }}
                      />
                    )}
                    {...rest}
                  />
                </FormControl>

                {showError && <TextErrors>{error.message}</TextErrors>}
              </>
            );
          }}
        />
      </div>
    </LocalizationProvider>
  );
};

export default DatePickerUI;
