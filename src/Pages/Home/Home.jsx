import React from 'react'
import './Home.css'
import Navbar from '../../Components/Navbar/Navbar'
import Hero_banner from '../../assets/hero_banner.jpg'
import Hero_Title from '../../assets/hero_title.png'
import Play_Icon from '../../assets/play_icon.png'
import Info_Icon from '../../assets/info_icon.png'
import TitleCards from '../../Components/Title Cards/TitleCards'
const Home = () => {
  return (
    <div className='Home'>
    <Navbar/>
    <div className="Hero">
      <img src={Hero_banner} alt="" className='banner-img'/>
      <div className="Hero-caption">
        <img src={Hero_Title} alt="" className='caption-img' />
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur quae ipsam obcaecati ratione dolore consequatur. Iusto qui alias quia, cumque veritatis ipsum eum reiciendis, nobis, corrupti doloribus amet laudantium iste.</p>
        <div className="Hero-btns">
          <button className='btn'><img src={Play_Icon} alt="" />Play</button>
          <button className='btn dark-btn'><img src={Info_Icon} alt="" />More Info</button>
        </div>
        <TitleCards/>
      </div>
    </div>
    </div>
  )
}

export default Home