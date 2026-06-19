import React from "react";
import "../Styles/homePage.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
    
      const navigate = useNavigate();
    return (
        <section className="home">

            <div className="heroText">

                <h1 className="pagetext">
                    Simples.
                    <br />
                    Saborosa.
                </h1>

                <h1 className="pagetextRed">
                    Perfeita.
                </h1>

                <p>Do jeitinho que você gosta.</p>

                <button className="cardapio" onClick={()=> navigate("/menu")}>
                    VER CARDÁPIO
                </button>

            </div>

            <div className="heroImage">
                <img
                    className="logoImg"
                    src="https://pizzariarapidita.com.br/wp-content/uploads/2022/10/pizza.png"
                    alt="Pizza"
                />
            </div>

        </section>
    );
};

export default Home;