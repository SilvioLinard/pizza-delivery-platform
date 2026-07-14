import React from "react";
import "../Styles/Card.css";

const PizzaCard = (props) => {

    return (

        <div className="pizzaCard">

            <img
                src={props.imagem}
                alt={props.nome}
        
            />

            <p>{props.nome}</p>
            <p>{props.price}</p>

          <button className="cardPedido">
                Fazer Pedido
            </button>

        </div>

    );

}

export default PizzaCard;