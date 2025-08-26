import React, { useState } from 'react'
import Cards from '../Components/Cards'
import { proppic } from '../assets/propspic'

function Home() {
  const propertyData = [
    {
      id: "1",
      pic: proppic.proppic1,
      title: "561 Walnut Hill Ln, Dallas, TX 75229",
      price: 1500,
      size: "30 Sq. Ft.",
      bedrooms: "3 Bedrooms",
      description: "A comfortable residential property located in a quiet and cozy area",
    },
    {
      id: "2",
      pic: proppic.proppic2,
      title: "1808 Bolingbroke Pl, Fort Worth, TX 76140",
      price: 1300,
      size: "40 Sq. Ft.",
      bedrooms: "2 Bedrooms",
      description: "Perfect for those who love both city life and the countryside.",
    },
    {
      id: "3",
      pic: proppic.proppic3,
      title: "924 Bel Air Rd, Los Angeles, CA 90077",
      price: 1800,
      size: "50 Sq. Ft.",
      bedrooms: "4 Bedrooms",
      description: "A luxury mansion located in a prestigious area.",
    },
    {
      id: "4",
      pic: proppic.proppic4,
      title: "13510 W Cheery Lynn Rd, Avondale, AZ 85392",
      price: 2700,
      size: "90 Sq. Ft.",
      bedrooms: "2 Bedrooms",
      description: "A luxury mansion for people who enjoy the high-end amenities.",
    },
    {
      id: "5",
      pic: proppic.proppic1,
      title: "Another 561 Walnut Hill Ln, Dallas, TX 75229",
      price: 2100,
      size: "30 Sq. Ft.",
      bedrooms: "3 Bedrooms",
      description: "Another cozy residential property in Dallas.",
    },
    {
      id: "6",
      pic: proppic.proppic2,
      title: "Another 1808 Bolingbroke Pl, Fort Worth, TX 76140",
      price: 2850,
      size: "40 Sq. Ft.",
      bedrooms: "2 Bedrooms",
      description: "Perfect for enjoying both city and countryside life.",
    },
  ];
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("asc");

  const filteredProperties = propertyData
  .filter((property) =>
    property.title.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  

  return (
    <div className='min-h-screen text-t-white bg-dark'>
      <h1 className='text-center pt-3 text-3xl font-bold'>POPULAR PROPERTIES</h1>
      <div className='flex justify-between px-6'>
        <input
          type="text" 
          className='w-1/4 rounded-full text-t-Black px-2 min-h-3'
          placeholder='Search'
          onChange={(e)=> setSearch(e.target.value)}
        />
        <select
          className="lg:w-1/6 md:w-1/4 w-1/3 rounded-full text-t-Black px-2 min-h-3"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>

      </div>
      <section className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 ">      
        {filteredProperties.map((property)=>{
          return <Cards 
            id={property.id}
            pic={property.pic}
            title={property.title}
            price={property.price}
            size={property.size}
            bedrooms={property.bedrooms}
            description={property.description}
          />
        })}
      </section>
    </div>
  )
}
export default Home


{/* <Cards id="1" pic={proppic.proppic1} title="561 Walnut Hill Ln, Dallas, TX 75229" price="1500" size="30 Sq. Ft." bedrooms="3 Bedrooms" description="A comfortable residential property located in a quiet and cozy area"/>

<Cards id="2" pic={proppic.proppic2} title="1808 Bolingbroke Pl, Fort Worth, TX 76140" price="1300" size="40 Sq. Ft." bedrooms="2 Bedrooms" description="Perfect for those who love both city life and the countryside."/>

<Cards id="3" pic={proppic.proppic3} title="924 Bel Air Rd, Los Angeles, CA 90077" price="1800" size="50 Sq. Ft." bedrooms="4 Bedrooms" description="924 Bel Air Rd, Los Angeles, CA 90077"/>

<Cards id="4" pic={proppic.proppic4} title="13510 W Cheery Lynn Rd, Avondale, AZ 85392" price="2700" size="90 Sq. Ft." bedrooms="2 Bedrooms" description="A luxury mansion for people who enjoy the high-end amenities."/>

<Cards id="5" pic={proppic.proppic1} title="561 Walnut Hill Ln, Dallas, TX 75229" price="1500" size="30 Sq. Ft." bedrooms="3 Bedrooms" description="A comfortable residential property located in a quiet and cozy area"/>

<Cards id="6" pic={proppic.proppic2} title="1808 Bolingbroke Pl, Fort Worth, TX 76140" price="1300" size="40 Sq. Ft." bedrooms="2 Bedrooms" description="Perfect for those who love both city life and the countryside."/> */}

{/* <section>
  <div className='text-center sm:px-16 p-4 mb-3'>
  <h1 className='md:text-3xl text-2xl font-bold'>RESIDENTIAL PROPERTY CATEGORIES</h1>
  <p>At our Agency, we work with various type of residential real estate property. You can find out more about our properties by browsing our website</p>
  </div>
  
  <div className='flex flex-col items-center sm:flex-row px-3 mb-3 gap-3'>
  <div>
  <img src={proppic.rproppic1} alt="" />
  <p>Single-Family Home</p>
  </div>
  <div>
  <img src={proppic.rproppic2} alt="" />
  <p>TownHouses</p>
  </div>
  <div>
  <img src={proppic.rproppic3} alt="" />
  <p>Multi-Family Home</p>
  </div>
  <div>
  <img src={proppic.rproppic4} alt="" />
  <p>Conodominiums</p>
  </div>
  </div>
  <div className='flex justify-center mb-3'>
  <ButtonComp btnText="VIEW ALL PROPERTIES"/>
  </div>
  
  </section> */}