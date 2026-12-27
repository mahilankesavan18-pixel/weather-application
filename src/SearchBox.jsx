
import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (city.trim().length < 2) {
      return;
    }

    onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        label="Enter City Name"
        value={city}
        onChange={handleChange}
        helperText={
          city.length > 0 && city.trim().length < 2
            ? "Enter at least 2 characters"
            : ""
        }
      />

      <Button type="submit" variant="contained">
        Search
      </Button>
    </form>
  );
}

export default SearchBox;
