import logo from "./img/logo.png"


export default function Header(){
    return(
        <div className="text-center bg-dark text-white p-3">
            <img style={{width:'10%', height: 'auto', borderRadius:'10px'}} src={logo}
            alt="Logo de la aplicacion"></img>
            <h1>Mi aplicacion de gestion de reservas</h1>
        </div>
    )
}