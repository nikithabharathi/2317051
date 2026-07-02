import { ToggleButton, ToggleButtonGroup } from "@mui/material";

const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      size="small"
      sx={{ flexWrap: "wrap", gap: 0.5 }}
      textTransform="none"
      onChange={(event, newValue) => {
      
      
  
      if (newValue !== null) {
          onChange(newValue);
        }
      }}
    >
      {filters.map((filter) => (
        <ToggleButton key={filter} value={filter}>
          {filter}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}