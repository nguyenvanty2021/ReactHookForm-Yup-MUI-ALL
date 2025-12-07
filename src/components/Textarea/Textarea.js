// src/components/Textarea/Textarea.js
import { useFormContext, Controller } from "react-hook-form";
import { TextField, FormControl, FormLabel } from "@mui/material";
import TextErrors from "../TextErrors/TextErrors";

const Textarea = ({ label, name, ...rest }) => {
  const { control } = useFormContext();

  return (
    <div style={{ marginTop: 8 }}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <>
            <FormControl fullWidth error={Boolean(error)}>
              <FormLabel sx={{ color: error ? "error.main" : "text.primary" }}>
                {label}
              </FormLabel>

              <TextField
                fullWidth
                multiline
                minRows={3}
                id={name}
                {...field}
                {...rest}
                error={Boolean(error)}
                helperText=""
              />
            </FormControl>

            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Textarea;
