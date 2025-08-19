import { IoMdCall, IoMdContact } from "react-icons/io";
import { FaMapMarkerAlt, FaShoppingCart } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { GoMail } from "react-icons/go";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";

let arr=[{
    img:"./pizza.png",
    h1:"Delicious Pizza",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,icon:<FaShoppingCart />
,price:"$20",
},
{img:"bargar.png",
h1:"Delicious Burger",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$10",
icon:<FaShoppingCart />
},
{img:"./Pizzatype1.png",
h1:"Delicious Pizza",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./pasta.png",
h1:"Delicious Pasta",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./french.png",
h1:"French Fries",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./roundpiza.png",
h1:"Delicious Pizza",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./tamoto.png",
h1:"Tasty Burger",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./hello.png",
h1:"Tasty Burger",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
{img:"./tastypasta.png",
h1:"Delicious Pasta",
p:"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"
,price:"$20",
icon:<FaShoppingCart />
},
]
let App=()=>{
return <>
<section className="border-2 h-146.5 bg-[url(./img1.jpg)] bg-cover h-[650px]" >
<nav className=" h-20 flex justify-around pt-5">
<div className="text-white  w-50 custom-dancing text-[30px]">Feane</div>
<div className="text-white w-100 flex justify-around ">
    <div className="hover:text-[#FFBE33] cursor-pointer ">HOME</div>
    <div className="hover:text-[#FFBE33] cursor-pointer ">MENU</div>
    <div className="hover:text-[#FFBE33] cursor-pointer ">ABOUT</div>
    <div className="hover:text-[#FFBE33] cursor-pointer ">BOOKTABLE</div>

</div>
<div className="text-white  w-80 flex justify-evenly">
    <h1 className="hover:text-[#FFBE33] cursor-pointer "><IoMdContact /></h1>
    <h2 className="hover:text-[#FFBE33] cursor-pointer "><FaShoppingCart /></h2>
    <h1 className="hover:text-[#FFBE33] cursor-pointer"><CiSearch /></h1>
    <div className="bg-[#FFBE33] w-[120px] text-center cursor-pointer h-[30px] rounded-[100px] ">OrderOnline</div>
</div>
</nav>
<br />
<aside className=" h-[500px] w-[500px] text-white pl-[47px]">
    <h1 className=" text-[40px] custom-dancing pt-[90px] ">Fast Food Restaurant</h1>
    <p className=" w-[600px]   " >Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad <br /> mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.</p>
   <br /> <button className=" bg-[#FFBE33] h-[30px] w-[120px] rounded-[100px] ">Order Now</button>
</aside>
</section>
<aside className=" h-[585px]">
    <div className="flex  p-[100px]  gap-[30px]">
        <div className="border-2 border-2 flex text-[white] font-[cursive] rounded-[10px] bg-[#222831] p-[20px] h-[220px] w-[500px]">
            <div className="border-4 border-[yellow] truncate rounded-[100px] w-[160px] h-[160px]  ">
                <img  className="rounded-[100px] w-[180px] h-[150px] hover:scale-120"  src="./imgi_2_o1.jpg" alt="" />
            </div>
            <div className="p-[30px] ">
                <h1 className="text-[20px] font-[cursive]">Tasty Thursdays</h1>
                <h1 className="text-[30px]">20% Off</h1><br />
                <h1 className="bg-[#FFBE33] h-[30px] w-[150px]   text-center text-[center] rounded-[100px] cursor-pointer ">Order Now <FaShoppingCart className="mt-[-20px] ml-[120px]"/> </h1>
            </div>
        </div>
        <div className=" h-[220px] font-[cursive] flex text-[white] p-[20px] rounded-[10px] w-[500px] bg-[#222831]" >
            <div className="border-4 border-[yellow] rounded-[100px] w-[160px] h-[160px]  ">
                <img  className="rounded-[100px] w-[180px] h-[150px]" src="./paste.jpg" alt="" />
            </div>
            <div className="p-[30px]">
                <h1>Tasty Thursdays</h1>
                <h1 className="text-[30px] ">15% Off</h1><br />
                <h1 className=" bg-[#FFBE33] h-[30px] w-[150px] cursor-pointer  text-center text-[center] rounded-[100px] ">Order Now <FaShoppingCart className="mt-[-20px] ml-[120px]" /> </h1>
            </div>
        </div>
    </div>
    <div className="custom-dancing text-[30px] pl-[20px] ml-[580px]">Our Menu</div>
    <div className="pl-[430px] pt-[30px]" >
        <ol className="flex justify-around  pl-[30px] w-[500px] font-[cursive]">
        <li >All</li>
        <li>Burger</li>
        <li>Pizza</li>
        <li>Pasta</li>
        <li>Fries</li>
        </ol>
    </div>
</aside>
<main className=" h-[1300px] pl=[80px]  pl-[65px] grid grid-cols-3  gap-4 ">
   { arr.map((e)=>{
    let{img,h1,price,p,icon}=e
        return <>
       <div className="  bg-[#222831] w-[360px] h-[400px] rounded-[10px] rounded-tr-[15px] rounded-tl-[15px] ">
        <div className=" pl-[100px] rounded-tl-[11px] rounded-tr-[11px] h-[200px] rounded-bl-[40px] bg-[#F1F2F3] pt-[30px]">
       <img src={img} className="h-[150px]  rounded-[100px] w-[150px]" alt="" /><br />
       </div>
       <div className=" text-[white]  p-[25px] h-[250px]">
        <h1 className="text-[25px]">{h1}</h1>
        <h2>{p}</h2>
        <div className=" flex pt-[10px] justify-between">
        <h1>{price}</h1>
        <h2 className=" h-[40px] w-[40px] bg-[#FFBE33] pl-[10px] pt-[12px] rounded-[100%] ">{icon}</h2>
        </div>
        </div>
       </div>
       
        </>
    })
}
<div className="pl-[500px] pt-[10px]"><button className=" bg-[#FFBE33] h-[40px] w-[150px] rounded-[100px] text-[white] cursor-pointer">ViewMore</button></div>
</main><br /><br /><br /><br /><br /><br />
<section className=" bg-[#222831] h-[780px] flex ">
    <div className="pl-[100px] pt-[100px]">
<img src="./berffff.png" className="h-[600px]" alt="" />
</div>
<div className=" text-[white] pt-[300px] pl-[50px] h-[700px] w-[600px]">
   <h1 className="text-[30px] custom-dancing">We Are Feane</h1> <br />
    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All</p>
<br /> <div className=" pt-[10px]"><button className=" bg-[#FFBE33] h-[40px] w-[150px] rounded-[100px] text-[white] cursor-pointer">ReadMore</button></div>
</div>
</section>
<aside className=" h-[600px] flex pl-[70px] pt-[100px]">
    <div>
    <h1 className=" text-[30px] custom-dancing w-[250px]  ">Book A Table</h1><br />
    <input type="text"  className="border-1 w-[500px] h-[40px] pl-[20px]  rounded-[5px]" placeholder="Your Name" id="" /><br /><br />
    <input type="text" className="border-1 w-[500px] h-[40px] pl-[20px] rounded-[5px]" placeholder="Phone Number" name="" id="" /><br /><br />
    <input type="text" className="border-1 w-[500px] h-[40px] pl-[20px] rounded-[5px]" placeholder="Your Email" name="" id="" /><br /><br />
    <input type="number" className="border-1 w-[500px] h-[40px] pl-[20px] rounded-[5px]" placeholder="How many persons" name="" id="" /><br /><br />
    <input type="date" className="border-1 w-[500px] h-[40px] pl-[20px] rounded-[5px]" placeholder="" name="" id="" />
<br /><br /><div className=" pt-[10px]"><button className=" bg-[#FFBE33] h-[40px] w-[150px] rounded-[100px] text-[white] cursor-pointer">ReadMore</button></div>
</div>
<div className=" w-[600px]">
    <iframe className="h-[370px] w-[520px] pt-[70px] pl-[50px] rounded-[10px]" src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60486.675118298226!2d78.4354150930817!3d17.359192759187447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1755426473682!5m2!1sen!2sin"   allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>
</aside>
<article className=" h-[500px]">
    <div className="pl-[500px] custom-dancing text-[30px]">What Says Our Customers</div><br />
    <aside className="flex justify-evenly  p-[20px] ">
  <div className=" text-[white]  rounded-[10px] bg-[#222831] p-[20px] h-[200px] w-[570px]">
    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words </p>
  <br /><p className="text-[20px]">Moana Michell</p>
  <h1>Magna aliqua</h1>
  </div>
<div className=" h-[200px]   text-[white] p-[20px] rounded-[10px] w-[570px] bg-[#222831]" >
    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words </p>
   <br /> <h1 className="text-[20px]">Mike Hamell</h1>
    <h1>Magna aliqua</h1>
</div>

</aside>
<main className="flex  w-[700px] pl-[0px] justify-between ml-[70px]">
<div className="border-5  border-[#FFBE33] h-[130px] w-[120px] rounded-[100px]">
    <img className="h-[122px] w-[120px] rounded-[100px]" src="./boy.png" alt="" />
    <h1 className=" h-[15px] w-[15px] bg-[#FFBE33] rounded-bl-[1500px] rounded-br-[10px] rounded-tr-[50px] ml-[70px] mt-[-130px]"></h1>
</div>
<div className="border-5 border-[#FFBE33] h-[130px] w-[125px] rounded-[100px] ">
    <img className="h-[122px] w-[120px] rounded-[100px]" src="./girl.jpg" alt="" />
    <h1 className=" h-[15px] w-[15px] bg-[#FFBE33] rounded-bl-[1500px] rounded-br-[10px] rounded-tr-[50px] ml-[70px] mt-[-130px]"></h1> 
</div>
</main>
</article>

<div className="border-2 w-[1265px] h-[100px] pl-[590px] text-[white] flex">
    <h1 className="border-2 w-[50px] h-[50px] p-[12px] text-[20px] bg-[#FFBE33] rounded-[100px]">
 <IoIosArrowBack />
    </h1>
    <h1 className="border-2 w-[50px]  h-[50px] p-[12px] text-[20px] bg-[#FFBE33] rounded-[100px]">
       <IoIosArrowForward />
    </h1>
</div>
<footer className="bg-200 w-[1265px] bg-[#222831] text-[20px] text-[white]  flex   h-[450px]  ">
      <div className=" w-[500px] h-[450px] pl-[90px] pt-[100px]">
        <h1 className="custom-dancing text-[30px] " >Contact Us</h1>
  <div className="flex gap-[10px]"> <h1 className="pt-[8px]"><IoLocationSharp /></h1> 
   <h1 className=" w-[200px] h-[20px] "> Location</h1></div> 
      <h2 className="flex gap-[10px]">  <h1 className="pt-[8px]"><IoMdCall /></h1>
       <h1> call+01 01 1234567890 </h1>
       </h2>
       <div className="flex gap-[10px]">
        <h1  className="pt-[8px] pr-[5px]]"><IoMdMail /></h1>
        <h1> demo@gmail.com</h1>
        </div>
        
      </div>
      <div className=" w-[500px]  h-[450px] ">
        <h1 className="custom-dancing text-[30px] pt-[80px] pl-[100px]">Feane</h1>
        <h1 className="text-[20px]">
            Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with
        </h1>
        <br />
        <div>
        <h2 className="flex gap-[5px] ml-[100px] "><svg className="cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" class="bi bi-instagram" viewBox="0 0 16 16">
  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"/>
</svg>
<svg className="cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" class="bi bi-twitter" viewBox="0 0 16 16">
  <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334q.002-.211-.006-.422A6.7 6.7 0 0 0 16 3.542a6.7 6.7 0 0 1-1.889.518 3.3 3.3 0 0 0 1.447-1.817 6.5 6.5 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.32 9.32 0 0 1-6.767-3.429 3.29 3.29 0 0 0 1.018 4.382A3.3 3.3 0 0 1 .64 6.575v.045a3.29 3.29 0 0 0 2.632 3.218 3.2 3.2 0 0 1-.865.115 3 3 0 0 1-.614-.057 3.28 3.28 0 0 0 3.067 2.277A6.6 6.6 0 0 1 .78 13.58a6 6 0 0 1-.78-.045A9.34 9.34 0 0 0 5.026 15"/>
</svg><svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
  <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
</svg>
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" class="bi bi-linkedin" viewBox="0 0 16 16">
  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
</svg>
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" class="bi bi-pinterest" viewBox="0 0 16 16">
  <path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0"/>
</svg>
</h2><br />
<h1 className="text-[15px]">© 2025 All Rights Reserved By Free Html Templates</h1>
<h2 className="text-[15px] pl-[50px]">
© Distributed By ThemeWagon</h2><br />
</div >

      </div>
      <div className=" pl-[100px] pt-[100px] w-[500px] h-[450px] ">
        <h1 className="custom-dancing text-[30px]">Opening Hours</h1>
        <h2 className="pl-[25px]">Everyday</h2>
        <h2>10.00 Am -10.00 Pm</h2>
      </div>
</footer>
</>
}
export default App