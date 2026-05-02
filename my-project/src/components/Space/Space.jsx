import Beauty from '/src/assets/images/space-image.png'
import { Box, Typography, Button } from "@mui/material";
export default function Space() {
return(
 <section className="bg-[#F2F5FF] h-[874px] justify-center mt-[60px]"> 
    <div className="flex ml-[70px]">
 
 <div className='mt-[295px]'>
<Box
          sx={{
            p: { xs: 3, md: 6 },
            borderRadius: "8px",
            maxWidth: "643px",
            maxHeight: "443px",
            ml:'161px',
          }}
        >
          <Typography
            sx={{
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
              color: "#333333",
              mb: 2,
            }}
          >
           Beautify Your Space
          </Typography>

          <Typography
            sx={{
              color: "#666666",
              mb: 3,
              lineHeight: 1.6,
              fontSize:'20px',
              fontWeight:'normal'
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
 </div>
        <div className='mt-[60px] ml-[62px]'>
            <img src={Beauty} alt="" className='w-[500px] h-[754px] rounded-tl-[50px] rounded-br-[50px] overflow-hidden' />
        </div>
    </div>
 </section>
)
}