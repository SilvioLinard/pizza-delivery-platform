import React from "react";
import '../Styles/description.css'
import TrigoImg from "./imgs/trigo.jpg"
import PreparoImg from "./imgs/preparaçao.jpg"
import LojaImg from "./imgs/loja.avif"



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

            <div className="descriptionTwo">
                <p>
                    Antes de chegar à mesa, cada pizza carrega uma história feita de dedicação, aprendizado e paixão.

                    Há anos, nossas mãos transformam ingredientes simples em momentos especiais. Cada massa preparada, cada ingrediente escolhido e cada pizza assada representam o cuidado de quem acredita que cozinhar é uma forma de criar memórias.

                    Essa jornada começou com pessoas que colocaram amor em cada detalhe, construída por pessoas que colocaram amor em cada detalhe. Um legado que começou com trabalho, união e o desejo de levar um sabor único para cada família.

                    Porque uma grande pizza não é feita apenas de ingredientes, mas das histórias e das pessoas que fazem parte dela.
                </p>
                <img src={PreparoImg} alt="preparaçao das massas" />

            </div>
            <h3 className="titleTree">Um lugar para criar memórias</h3>

            <div className="descriptionTree">
                <img src={LojaImg} alt="Ambiente da loja " />

                <p>
                    Mais do que servir uma boa pizza, acreditamos que cada refeição deve ser um momento especial. Nosso ambiente foi pensado para receber famílias, amigos e casais com o mesmo carinho que colocamos em cada receita.

                    Entre mesas compartilhadas, histórias contadas e o aroma que sai do forno, criamos um espaço onde tradição e sabor caminham juntos. Cada detalhe faz parte da nossa essência, transformando uma simples refeição em uma experiência que vale a pena lembrar.

                    Aqui, cada cliente é recebido como parte da nossa família, porque acreditamos que as melhores lembranças sempre acontecem ao redor de uma boa mesa.
                </p>
            </div>
            <div className="finalMessage">
    <h2>
        Mais do que pizzas, entregamos momentos que merecem ser lembrados.
    </h2>

    <p>
        Esperamos por você para fazer parte da nossa história.
    </p>
</div>
        </section>

    )
}

export default Description;