import { WhatsappLogoIcon, InstagramLogoIcon, GithubLogoIcon } from "@phosphor-icons/react";
import {useContext,type ReactNode} from "react";
import { AuthContext } from "../../contexts/AuthContext";

function Footer(){
    let data = new Date().getFullYear()

    const{ usuario} = useContext(AuthContext)

    let component: ReactNode

    if(usuario.token !==""){
        component =(

            <div className= "flex justify-center bg-indigo-900 text-white">
            <div className= "container flex flex-col items-center py-4">
                <p className= "text-xl font-bold">
                    Perifa Food | Copyright: {data}
                </p>
                <p className= "text-lg"> Acesse nossas redes sociais </p>
                <div className= "flex gap-2">
                    <a href= "https://github.com/JavaScript2025" target="_blank">
                    <GithubLogoIcon size={48} weight= "bold"  />
                    </a>
                    <a href= "https://www.instagram.com/carolainetsg/" target="_blank">
                    <InstagramLogoIcon size={48} weight= "bold"/>
                    </a>
                    <a href= "http://wa.me/5555996152768" target="_blank">
                    <WhatsappLogoIcon size={48} weight= "bold"  />
                    </a>
                </div>
            </div>
        </div>

        )
    }
    return (
        <>
        {component}
        
        </>
    )
}
export default Footer