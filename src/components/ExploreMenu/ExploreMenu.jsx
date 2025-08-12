import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'
const ExploreMenu = ({category,setCategory}) => {


  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore our Menu</h1>
      <p className='explore-menu-text'>Discover a world of flavors with our carefully crafted menu, featuring dishes made from the freshest ingredients and inspired by cuisines from around the globe. Whether you’re craving a comforting classic, a bold new taste, or a sweet indulgence, our menu has something to satisfy every craving. Take your time, explore, and let your next favorite meal find you.</p>
      <div className="explore-menu-list">
        {menu_list.map((item,index)=>{
            return (
                <div  onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menu-list-item">
                    <img className={category===item.menu_name?"active":""} src={item.menu_image} alt='' />
                    <p>{item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
