import React from "react";
import '../Styles/description.css'
import TrigoImg from "./imgs/trigo.jpg"
import PreparoImg from "./imgs/preparaçao.jpg"



const Description = () => {
    return (
        <section className="colors">
            <div>

                <h1 className="title1">Conheça nossa Historia</h1>

            </div>
            <div className="description">
                <img src={TrigoImg} alt="Colheita de trigo" />

                <p>
                    Tudo começa na terra, onde cada ingrediente carrega uma história de dedicação e cuidado. Assim como o trigo que é cultivado e colhido com atenção, acreditamos que uma grande pizza nasce da escolha dos melhores ingredientes e do respeito por cada etapa do processo.

                    Nossa paixão pela arte da pizzaria surgiu do desejo de transformar sabores simples em momentos especiais. Da seleção da farinha ao preparo da massa, cada detalhe é pensado para entregar uma experiência única, com o verdadeiro sabor de uma pizza artesanal.

                    Mais do que preparar pizzas, buscamos criar memórias ao redor da mesa, unindo tradição, qualidade e o carinho presente em cada fatia.
                </p>
            </div>
                                <h3 className="titleTwo">Tradição que atravessa gerações</h3>

            <div className="description">
                <p>
                    Antes de chegar à mesa, cada pizza carrega uma história feita de dedicação, aprendizado e paixão.

Há anos, nossas mãos transformam ingredientes simples em momentos especiais. Cada massa preparada, cada ingrediente escolhido e cada pizza assada representam o cuidado de quem acredita que cozinhar é uma forma de criar memórias.

Essa jornada começou com pessoas que colocaram amor em cada detalhe, construída por pessoas que colocaram amor em cada detalhe. Um legado que começou com trabalho, união e o desejo de levar um sabor único para cada família.

Porque uma grande pizza não é feita apenas de ingredientes, mas das histórias e das pessoas que fazem parte dela.
                </p>
                                <img src={PreparoImg} alt="Colheita de trigo" />

            </div>
        </section>

    )
}

export default Description;