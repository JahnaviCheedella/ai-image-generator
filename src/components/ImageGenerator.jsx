import React, { useState } from "react";
import {
  Box,
  Grid,
  TextField,
  Typography,
  InputAdornment,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";
import default_image from "../assets/default_image.png";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("/");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (data.error) {
        setError(data.error);
      } else {
        setError("");
        setImageUrl(data.images[0]);
      }
    } catch (err) {
      console.error("Error generating image:", err);
      setError("Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid
      container
      spacing={2}
      p={2}
      flexDirection={"column"}
      alignItems="center"
      height={"100vh"}
      justifyContent={"center"}
    >
      <Typography variant="h4" fontWeight="bold">
        AI Image&nbsp;
        <Box component="span" sx={{ color: "#e60073" }}>
          Generator
        </Box>
      </Typography>

      {/* Image with loader overlay */}
      {!loading && (
        <Box
          component="img"
          src={imageUrl === "/" ? default_image : imageUrl}
          alt="Generate an image"
          width="20%"
          sx={{
            borderRadius: 2,
            // opacity: loading ? 0.6 : 1,
            // transition: "opacity 0.3s ease-in-out",
          }}
        />
      )}

      {loading && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(0, 0, 0, 0.14)",
            borderRadius: "16px",
            p: 3,
            minWidth: "120px",
          }}
        >
          <CircularProgress size={50} sx={{ color: "#e60073" }} />
          <Typography variant="body2" sx={{ mt: 2, color: "#fff" }}>
            Generating...
          </Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2, width: "40vw" }}>
          {error}
        </Alert>
      )}

      <Grid>
        <TextField
          fullWidth
          variant="outlined"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate"
          sx={{
            input: {
              color: "#fff",
              "&:-webkit-autofill": {
                WebkitBoxShadow: "0 0 0 100px #4e626cff inset",
                WebkitTextFillColor: "#fff",
              },
            },
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#4e626cff",
              borderRadius: "50px",
              width: "40vw",
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "1px solid #e60073",
              },
            },
          }}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: "50px",
                      backgroundColor: "#e60073",
                      color: "#fff",
                      mr: -1,
                    }}
                    onClick={handleImageGenerate}
                  >
                    Generate
                  </Button>
                </InputAdornment>
              ),
            },
          }}
        />
      </Grid>
    </Grid>
  );
};

export default ImageGenerator;
