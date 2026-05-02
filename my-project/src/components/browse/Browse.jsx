import Range1 from '/src/assets/images/range-image1.png'
import Range2 from '/src/assets/images/range-image2.png'
import Range3 from '/src/assets/images/range-image3.png'
function Browse() {
  return (
    <section>
        <div>
            <div className="texts text-center mt-[60px]">
          <h2 className='text-[32px] font-bold'>Browse The Range</h2>
          <p className='text-[20px] font-normal text-[#666666] mt-[20px]'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
            </div>
            <div className="flex justify-center mt-[50px] gap-[20px]">
      <img src={Range1} alt="" />
      <img src={Range2} alt="" />
      <img src={Range3} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Browse