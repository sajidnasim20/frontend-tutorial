import Common from "./Common";
import aboutUs from "../public/images.jpg"
import A from "./propsdriling/A";


const About=(props)=>{
console.log(props,"about")
    return(
        <>
        <Common title="About" img={aboutUs} visited="/gallery" />
<A data={props.data}/>
</>
    )
}


export default About;