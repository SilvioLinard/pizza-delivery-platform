import React from "react";
import "../Styles/homePage.css";
import { useNavigate } from "react-router-dom";
import { ReactComponent as TextIcon } from "../assets/Folha.svg"
import { ReactComponent as Arrow } from "../assets/arrow.svg"
import Footer from "../footer";

const Home = () => {

    const navigate = useNavigate();
    return (
        <>
        <section className="home">

            <div className="heroText">

                <h4>
                    <TextIcon className="textIcon" />

                    FEITA COM INGREDIENTES SELECIONADOS
                </h4>

                <h1 className="pagetext">
                    Simples.
                    <br />
                    Saborosa.
                </h1>

                <h1 className="pagetextRed">
                    Perfeita.
                </h1>


                <p>Do jeitinho que você gosta.</p>

                <button className="cardapio" onClick={() => navigate("/menu")}>
                    VER CARDÁPIO
                  <Arrow className="arrow" />

                </button>

            </div>

            <div className="heroImage">
                <img
                    className="logoImg"
                    src="PizzaHome.png"
                    alt="Pizza"
                />
            </div>


        </section>

        <Footer/>
        </>
       
    );
};

export default Home;