import "../Styles/footer.css";

import { ReactComponent as MotoIcon } from "../assets/moto.svg";
import { ReactComponent as HeartIcon } from "../assets/heart.svg";

import Forno from "../assets/forno.png";
import Moto from "../assets/trigo.png";

const Footer = () => {
    return (
        <footer>

            <div className="footerContainer">

                <div className="footerItem">

                    <div className="iconCircle">
                        <img src={Moto} alt="Moto" className="iconPng" />
                    </div>

                    <div className="footerText">
                        <h3>INGREDIENTES</h3>
                        <h3>FRESCOS</h3>
                        <span>SELECIONADOS</span>
                    </div>

                </div>

                <div className="divider"></div>

                <div className="footerItem">

                    <div className="iconCircle">
                        <img src={Forno} alt="Forno" className="iconPng" />
                    </div>

                    <div className="footerText">
                        <h3>FORNO À LENHA</h3>
                        <span>SABOR ÚNICO</span>
                    </div>

                </div>

                <div className="divider"></div>

                <div className="footerItem">

                    <div className="iconCircle">
                        <MotoIcon className="iconSvg" />
                    </div>


                    <div className="footerText">
                        <h3>ENTREGA RÁPIDA</h3>
                        <span>E SEGURA</span>
                    </div>

                </div>

                <div className="divider"></div>

                <div className="footerItem">

                    <div className="iconCircle">
                        <HeartIcon className="iconSvg" />
                    </div>

                    <div className="footerText">
                        <h3>FEITO COM</h3>
                        <span>AMOR</span>
                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;