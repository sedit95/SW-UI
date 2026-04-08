import { Paper, Stack, Typography, Box } from "@mui/material";

interface SummaryCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
}

const SummaryCard = ({ title, value, subtitle }: SummaryCardProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 4,
        height: "100%",
        border: "1px solid rgba(15, 23, 42, 0.08)",
        background:
          "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,250,252,1) 100%)",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.05)",
        transition: "all 0.25s ease",
        position: "relative",
        overflow: "hidden",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
          borderColor: "rgba(59, 130, 246, 0.18)",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -28,
          right: -28,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "rgba(59, 130, 246, 0.06)",
        }}
      />

      <Stack spacing={1.25} sx={{ position: "relative", zIndex: 1 }}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            color: "text.secondary",
            letterSpacing: "0.01em",
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "#0f172a",
            lineHeight: 1.1,
            fontSize: { xs: "1.75rem", md: "2rem" },
          }}
        >
          {value}
        </Typography>

        {subtitle ? (
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              lineHeight: 1.6,
              display: "block",
              maxWidth: "95%",
            }}
          >
            {subtitle}
          </Typography>
        ) : null}
      </Stack>
    </Paper>
  );
};

export default SummaryCard;