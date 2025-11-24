import { Box, Container, Typography, Paper, Stack } from "@mui/material";
const AboutPage = () => {
  return (
    <Box sx={{ py: 8, alignSelf: "center" }}>
      <Container maxWidth="md">
        
        <Stack spacing={4}>
          
          <Typography 
            variant="h3" 
            component="h2" 
            fontWeight={700} 
            textAlign="center"
          >
            About EcoHabit
          </Typography>

          
          <Paper 
            elevation={3}
            sx={{ p: 4, borderRadius: 3 }}
          >
            <Stack spacing={3}>
              
              <Typography variant="h6" fontWeight={600}>
                
              </Typography>
              <Typography variant="body1">
                EcoHabit is built with one simple mission — to inspire sustainable
                living through small, meaningful daily actions. By helping you
                track habits like recycling, commuting, and food choices, it guides
                you toward greener alternatives.
              </Typography>

              <Typography variant="h6" fontWeight={600}>
                
              </Typography>
              <Typography variant="body1">
                You’re not alone. EcoHabit connects you with a community of 
                like-minded individuals who care about the planet. Together, we 
                support and motivate each other to adopt eco-friendly habits.
              </Typography>

              <Typography variant="h6" fontWeight={600}>
                
              </Typography>
              <Typography variant="body1">
                Every action matters. Whether it’s recycling correctly or choosing 
                sustainable alternatives, your efforts contribute to a collective 
                positive impact on our planet.
              </Typography>

              <Typography variant="h6" fontWeight={600}>
                
              </Typography>
              <Typography variant="body1">
                As our community grows, EcoHabit aims to create stronger environmental 
                awareness, reduce carbon footprints, and make sustainability simple 
                and rewarding for everyone.
              </Typography>

            </Stack>
          </Paper>

        </Stack>
      </Container>
    </Box>
  );
};

export default AboutPage;
