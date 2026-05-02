import Beauty from '/src/assets/images/space-image.png'
import { Box, Typography, Button } from "@mui/material";
export default function Space() {
return(
 <section className="bg-[#F2F5FF] h-[874px]"> 
    <div className="flex gap-[62px]">
 <Box
          sx={{
            p: { xs: 3, md: 6 },
            borderRadius: "8px",
            maxWidth: "643px",
            maxHeight: "443px",
            pt:'295px',
            ml:'161px',
          }}
        >
          <Typography
            sx={{
              left: "707px",
              top: "155px",
              position: "absolute",
              fontSize: "12px",
              letterSpacing: "2px",
              color: "gray",
              mb: 1,
            }}
          >
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#0f3d5e",
              mb: 2,
            }}
          >
           Beautify Your Space
          </Typography>

          <Typography
            sx={{
              color: "#555",
              mb: 3,
              lineHeight: 1.6,
            }}
          >
          Do eiusmod tempor incididunt ut labore et <br /> dolore magna aliqua. Ut enim ad minim veniam, <br />quis nostrud exercitation ullamco laboris.
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#0f3d5e",
              borderRadius: "30px",
              px: 4,
              py: 1.5,
              "&:hover": {
                backgroundColor: "#0c2f47",
              },
            }}
          >
           LEARN MORE 
          </Button>
        </Box>
        <div>
            <img src={Beauty} alt="" className='w-[500px] h-[754px] rounded-tl-[50px] overflow-hidden' />
        </div>
    </div>
 </section>
)
}