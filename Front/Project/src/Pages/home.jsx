
import './home.css'
import galer from './imgs/galery.png'
export default function Home(){
    return (
        <>
        <section className="galery">
           <div className="baner1">
            <img src={galer} alt="" />
             <button>Посмотреть все картины</button>
             <hr />
           </div>
        </section>
        </>
    )
}