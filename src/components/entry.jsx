function Entry(props) {
    console.log(props)
    // const {img, country, link, city, date, text} = props
    const {elements} = props
   return (
     <main>
       
       <div className="container">
         <img
           src= {elements.img.src}
           alt= {elements.img.alt}
           className="profile_img"
         />

         <div className="content">
           <div className="heading">
             <i class="fa-solid fa-location-dot"></i>
             <p>{elements.country}</p>
             <a href= {elements.link} target="_tab">
               View on google Maps
             </a>
           </div>

           <h1>{elements.city}</h1>
           <h3 className="date">{elements.date}</h3>
           <p className="text_content">
                {elements.text}
           </p>
         </div>
       </div>
     </main>
   );
}

export default Entry