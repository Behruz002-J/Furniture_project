import Logo from "/src/assets/logo/logo-furniture.svg";
import Background from "/src/assets/images/background-header.png";
import IceTruck from '/src/assets/icons/delivery-truck.svg'
import Support from '/src/assets/icons/time.svg'
import Authentic from '/src/assets/icons/shield-11.svg'
import { Box, Typography, Button } from "@mui/material";

function Header() {
  return (
    <header className=" m-auto ">
      <div className=" flex justify-center relative">
        <nav className="flex justify-between gap-116.5 items-center h-[122px] items-center">
          <div className="left-nav w-full">
            <img src={Logo} alt="" />
          </div>
          <div className="right-nav ">
            <ul className="flex ">
              <li className="text-[14px] font-medium tracking-widest">
                <a href="#">
                  <span>Home</span>
                </a>
              </li>
              <li className="text-[14px] font-medium tracking-widest ml-[73px]">
                <a href="#">
                  <span>Service</span>
                </a>
              </li>
              <li className="text-[14px] font-medium tracking-widest ml-[70.18px]">
                <a href="#">
                  <span>Doctors</span>
                </a>
              </li>
              <li className="text-[14px] font-medium tracking-widest ml-[67px]">
                <a href="#">
                  <span>Products</span>
                </a>
              </li>
              <li className="text-[14px] font-medium tracking-widest ml-[61.6px]">
                <a href="#">
                  <span>Gallery</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div
        className="bg-center h-[500px] w-[1440px] h-[749px] bg-no-repeat"
        style={{ backgroundImage: `url(${Background})` }}
      >
        <Box
          sx={{
            backgroundColor: "#e9eef2",
            p: { xs: 3, md: 6 },
            borderRadius: "8px",
            maxWidth: "643px",
            maxHeight: "443px",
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
       <div className=" h-[150px] bg-[#F2F5FF] flex justify-around w-[100%]">
          <div className="flex gap-[28px] mt-[48px]">
           <div className="image">
             <img src={IceTruck} alt="" />
           </div>
           <div>
            <span className="text-[24px] font-semibold">Free Delivery</span>
            <p>Lorem ipsum dolor sit amet.</p>
           </div>
          </div>
           <div className="flex mt-[48px] gap-[27px]">
           <div>
             <img src={Support} alt="" />
           </div>
           <div>
            <span className="text-[24px] font-semibold">Support 24/7</span>
            <p>Lorem ipsum dolor sit amet.</p>
           </div>
          </div>
           <div className="flex mt-[48px] gap-[27px]">
           <div >
             <img src={Authentic} alt="" />
           </div>
           <div>
            <span className="text-[24px] font-semibold">100% Authentic</span>
            <p>Lorem ipsum dolor sit amet.</p>
           </div>
          </div>
        </div>
    </header>
  );
}

export default Header;
