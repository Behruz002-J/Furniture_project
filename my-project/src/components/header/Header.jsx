import Logo from "/src/assets/logo/logo-furniture.svg";
import Background from "/src/assets/images/background-header.png";
import IceTruck from "/src/assets/icons/delivery-truck.svg";
import Support from "/src/assets/icons/time.svg";
import Authentic from "/src/assets/icons/shield-11.svg";
import { Box, Typography, Button } from "@mui/material";

function Header() {
  return (
    <header className="w-full">

      <div className="flex justify-center">
        <nav className="flex justify-between items-center w-[1200px] h-[100px]">
          <img src={Logo} alt="logo" />

          <ul className="flex gap-12 text-[14px] font-medium tracking-widest">
            <li className="hover:text-violet-500"><a href="#">Home</a></li>
            <li className="hover:text-violet-500"><a href="#">Service</a></li>
            <li className="hover:text-violet-500"><a href="#">Doctors</a></li>
            <li className="hover:text-violet-500"><a href="#">Products</a></li>
            <li className="hover:text-violet-500"><a href="#">Gallery</a></li>
          </ul>
        </nav>
      </div>

      <div
        className="relative w-full h-[700px] bg-center bg-cover flex items-center"
        style={{ backgroundImage: `url(${Background})` }}
      >
        <div className="w-[1200px] mx-auto flex justify-end">
          
          <Box
            sx={{
              backgroundColor: "#e9eef2",
              p: 6,
              borderRadius: "12px",
              maxWidth: "500px",
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                letterSpacing: 2,
                color: "gray",
                mb: 1,
              }}
            >
              NEW ARRIVAL
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#0f3d5e",
                mb: 2,
              }}
            >
              Discover Our <br /> New Collection
            </Typography>

            <Typography
              sx={{
                color: "#555",
                mb: 3,
                lineHeight: 1.6,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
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
              BUY NOW
            </Button>
          </Box>

        </div>
      </div>

      <div className="w-full bg-[#F2F5FF] py-10">
        <div className="w-[1200px] mx-auto flex justify-between">

          <div className="flex gap-5 items-start">
            <img src={IceTruck} alt="" />
            <div>
              <h3 className="text-[20px] font-semibold">Free Delivery</h3>
              <p className="text-gray-500">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>

          <div className="flex gap-5 items-start">
            <img src={Support} alt="" />
            <div>
              <h3 className="text-[20px] font-semibold">Support 24/7</h3>
              <p className="text-gray-500">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>

          <div className="flex gap-5 items-start">
            <img src={Authentic} alt="" />
            <div>
              <h3 className="text-[20px] font-semibold">100% Authentic</h3>
              <p className="text-gray-500">Lorem ipsum dolor sit amet.</p>
            </div>
          </div>

        </div>
      </div>

    </header>
  );
}

export default Header;