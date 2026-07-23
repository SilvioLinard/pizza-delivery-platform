import React from "react";
import '../Styles/header.css'
import { useNavigate } from "react-router-dom";
import { ReactComponent as PizzaIcon } from "../assets/pizza.svg"

const Header = () => {
    const navigate = useNavigate();

    return (


        <div className="header">

            <div className="title">
                <h1>
                    Pizza & Cia
                    <PizzaIcon className="pizzaIcon"/>
                    </h1>
                      <p>Sabor que conquista!</p>
            </div>

            <div className="menu">
                <button onClick={() => navigate("/home")} >Início</button>

                <button onClick={() => navigate("/menu")}>Cardápio</button>
                <button onClick={() => navigate("/sobre")}>Sobre</button>
                <button >Contato</button>
            </div>

            <button className="pedido" >
                Peça Agora
            </button>
        </div>

    )
}
export default Header;