import React from "react"
import '../Styles/About.css'
import { useNavigate } from "react-router-dom";


const AboutUs = () => {
  const navigate = useNavigate();

  return (

    <section className="aboutHero">
      <img src="about.png " alt="Pizza artesanal" />

      <div className="overlay"></div>

      <div className="content">
        <h1>Quem Somos</h1>

        <p>
          Há mais de 10 anos preparando pizzas artesanais
          com ingredientes selecionados e muito carinho.
        </p>

        <button onClick={() => navigate("/Description")}>Conheça nossa história</button>
      </div>
    </section>
  )
}

export default AboutUs;

