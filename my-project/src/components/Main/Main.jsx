import Room from '/src/assets/images/empty-living-room.png'
import Room2 from '/src/assets/images/MaskGroup.png'
import Room3 from '/src/assets/images/MaskGroup2.png'
function Main() {
  return (
   <main>
  <div>
      <div className="">
     <div className='text-center mt-[60px] '>
      <h2 className='text-[32px] font-bold'>Inspiration Collection</h2>
      <span className='text-[#666666] mt-[20px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
     </div>
     <div className="collection flex gap-[40px] justify-center mt-[50px]">
    <div className="image1 mt-[38px] rounded-tl-[50px] overflow-hidden">
  <img src={Room} alt="" className="w-full h-full object-cover" />
</div>

<div className="image2 overflow-hidden w-[355px] h-[434px]">
  <img src={Room2} alt="" className="w-full h-full object-cover" />
</div>

<div className="image3 mt-[38px] rounded-tl-[20px] overflow-hidden">
  <img src={Room3} alt="" className="w-full h-full object-cover" />
</div>
     </div>
     <div>

     </div>
      </div>
    </div>
 </main>   
  )
}

export default Main