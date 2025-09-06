import meme1 from "../assets/meme1.png";
import meme2 from "../assets/meme2.png";
import meme3 from "../assets/meme3.png";




function Explore() {
    return (
      <div className="bg-[linear-gradient(45deg,_#000000_0%,_#1a1a1a_25%,_#000000_50%,_#0d0d0d_75%,_#000000_100%)] p-8 min-h-screen">
        {/* <div className=" p-2 flex w-52 h-52" style={{
          backgroundImage:"url('/src/assets/wllsmith.jpeg')",
          backgroundPosition:"center",
          backgroundSize:"cover",
          filter:"blur(8px)",
          zIndex:0
        }}></div> */}
        
         <div className=" flex flex-col justify-center items-center gap-11 m-0">
          <h1 className="text-white  text-5xl">For exploring more memes like these!👇</h1>
          <div className="flex gap-2">
              <img src={meme1} alt="Thisisameme" />
              <img src={meme2} alt="Thisisameme" />
              <img src={meme3} alt="Thisisameme" />


          </div>
          <button onClick={() => window.open('https://imgflip.com/','_blank')} className="group px-10 py-5 bg-gradient-to-r from-red-500 to-red-700 text-white font-bold rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 text-xl flex items-center justify-center space-x-3 ">Click Here!</button>
         </div>
       
      </div>
    );
  }
  export default Explore;
  