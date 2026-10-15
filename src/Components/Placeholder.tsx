import { Box, type CssProperties } from "@chakra-ui/react";

const Placeholder = () => {
  const props = {
    background: "#eee",
    position: "relative",
    width: "100%",
    flex: 1,
  } satisfies CssProperties;

  return (
    <Box
      p={3}
      pos="relative"
      zIndex={1}
      bg="white"
      display="flex"
      flexDirection={"column"}
      gap={2}
      borderRadius="8px"
      height="100%"
    >
      <Box {...props} />
      <Box {...props} />
      <Box {...props} />
      <Box {...props} />
      <Box {...props} />
    </Box>
  );
};

export default Placeholder;
