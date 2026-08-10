import React from "react";
import "../Styles/Card.css";

const PizzaCard = (props) => {

    return (
        <div className="pizzaCard">

            <img
                src={props.imagem}
                alt={props.nome}
            />

            <div className="pizzaInfo">

                <h2>{props.nome}</h2>

                <p className="ingredientes">
                    {props.ingredientes}
                </p>

                <p className="price">
                    {props.price}
                </p>

            </div>

            <button className="cardPedido">
                Fazer Pedido
            </button>

        </div>
    );
};

export default PizzaCard;