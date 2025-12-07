// src/components/Input/Input.js
import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import {
  TextField,
  IconButton,
  InputAdornment,
  FormControl,
  FormLabel,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import TextErrors from "../TextErrors/TextErrors";

const Input = ({ label, name, isPassword, ...rest }) => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = React.useState(false);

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
                id={name}
                {...field}
                {...rest}
                type={isPassword && !showPassword ? "password" : "text"}
                error={Boolean(error)}
                helperText=""
                InputProps={{
                  endAdornment: isPassword && (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((v) => !v)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </FormControl>

            {error && <TextErrors>{error.message}</TextErrors>}
          </>
        )}
      />
    </div>
  );
};

export default Input;
