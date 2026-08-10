import PizzaCard from './pizzaCard';
import { useState } from 'react';

const pizzas = [
    {
        nome: "Calabresa",
        categoria: "Salgadas",
        ingredientes: "Calabresa, queijo, cebola e molho de tomate",
        imagem: "https://cdnv2.moovin.com.br/bancadoholandes/imagens/produtos/det/bc57735ce04e7552f550b971a0d509f9cf181367_29072514251438.png",
        price: "R$ 30,00"
    },
    {
        nome: "Portuguesa",
        categoria: "Salgadas",
        ingredientes: "Presunto, queijo, ovos, cebola, milho e ervilha",
        imagem: "https://savegnagoio.vtexassets.com/arquivos/ids/458157/PizzaportuguesaSeara460g5.jpg?v=638652079459630000",
        price: "R$ 30,00"
    },
    {
        nome: "Frango",
        categoria: "Salgadas",
        ingredientes: "Frango desfiado, queijo e molho de tomate",
        imagem: "https://io.convertiez.com.br/m/trimais/shop/products/images/12799/medium/pizza-frango-c-catupiry-s-borda-unidade_10887.png",
        price: "R$ 30,00"
    },
    {
        nome: "Mista",
        categoria: "Salgadas",
        ingredientes: "Presunto, queijo, calabresa e molho de tomate",
        imagem: "https://bretas.vtexassets.com/arquivos/ids/183622/6571bed0558925a4e8897df8.jpg?v=638375500374200000",
        price: "R$ 30,00"
    },
    {
        nome: "Quatro Queijos",
        categoria: "Especiais",
        ingredientes: "Mussarela, parmesão, provolone e catupiry",
        imagem: "https://superpizzapan.com.br/wp-content/uploads/2024/04/quatro-queijos.png",
        price: "R$ 30,00"
    },
    {
        nome: "Napolitana",
        categoria: "Especiais",
        ingredientes: "Queijo, tomate, presunto e molho especial",
        imagem: "https://img.almanaqueculinario.com.br/receitas/20/df/pizza-napolitana.jpg",
        price: "R$ 30,00"
    },
    {
        nome: "Pepperoni",
        categoria: "Especiais",
        ingredientes: "Pepperoni, queijo e molho de tomate",
        imagem: "https://superpizzapan.com.br/wp-content/uploads/2024/04/pepperoni.png",
        price: "R$ 30,00"
    },
    {
        nome: "Marguerita",
        categoria: "Especiais",
        ingredientes: "Mussarela, tomate, manjericão e molho de tomate",
        imagem: "https://superpizzapan.com.br/wp-content/uploads/2024/04/marguerita.png",
        price: "R$ 30,00"
    },
    {
        nome: "Bacon",
        categoria: "Especiais",
        ingredientes: "Bacon, queijo e molho de tomate",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW805sjqdkRRvKvpwTZTRaLOuJ_rNQDzRzN3Sai7DaOw&s=10",
        price: "R$ 30,00"
    },
    {
        nome: "Carne do Sol",
        categoria: "Especiais",
        ingredientes: "Carne do sol, queijo, cebola e molho de tomate",
        imagem: "https://static.vecteezy.com/system/resources/previews/021/217/167/non_2x/sun-dried-meat-pizza-beef-jerky-png.png",
        price: "R$ 30,00"
    },
    {
        nome: "Frango com Catupiry",
        categoria: "Especiais",
        ingredientes: "Frango desfiado, catupiry e queijo",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC22WG7L_zIkNrRZBExLMn4OzNZzrpaNRhu413CDXO2A&s=10",
        price: "R$ 30,00"
    },
    {
        nome: "Brigadeiro",
        categoria: "Doces",
        ingredientes: "Chocolate e granulado",
        imagem: "https://emporiodasminipizzas.com.br/wp-content/uploads/2020/10/mini-pizza-de-brigadeiro-congelada.png",
        price: "R$ 30,00"
    },
    {
        nome: "Banana com Canela",
        categoria: "Doces",
        ingredientes: "Banana, canela e açúcar",
        imagem: "https://blog.novasafra.com.br/wp-content/uploads/2016/01/pizza-banana-com-canela-imgp-b1-5081bfc45c04ff4b1a000011-5081cf7a5c04ffd317000709-cdce03bd3d7b9d9ca2125193bedbb96a-780x450.jpeg",
        price: "R$ 30,00"
    },
    {
        nome: "Romeu e Julieta",
        categoria: "Doces",
        ingredientes: "Goiabada e queijo",
        imagem: "https://beatoven.com.br/wp-content/uploads/2025/02/pizza-romeu-julieta-fermentacao-lenta.png",
        price: "R$ 30,00"
    },
    {
        nome: "Chocolate com Morango",
        categoria: "Doces",
        ingredientes: "Chocolate e morangos",
        imagem: "https://beatoven.com.br/wp-content/uploads/2025/02/pizza-chocolate-morango-fermentacao-lenta.png",
        price: "R$ 30,00"
    },
    {
        nome: "Chocolate",
        categoria: "Doces",
        ingredientes: "Chocolate ao leite e chocolate granulado",
        imagem: "https://paradisepizzaria.com.br/site/img/produtos/281482_1_g.png",
        price: "R$ 30,00"
    }
];

const Cardapio = () => {
    const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");

    const pizzasFiltradas = categoriaSelecionada === "Todas"
        ? pizzas
        : pizzas.filter(
            (pizza) => pizza.categoria === categoriaSelecionada
        );

    const categorias = ["Todas", "Salgadas", "Especiais", "Doces"];

    return (
        <>
            <div className="categorias">
                {categorias.map((categoria) => (
                    <button
                        key={categoria}
                        onClick={() => setCategoriaSelecionada(categoria)}
                        className={
                            categoriaSelecionada === categoria
                                ? "categoriaAtiva"
                                : ""
                        }
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            <div className="menuCards">

                {pizzasFiltradas.map((pizza) => (
                    <PizzaCard
                        key={pizza.nome}
                        nome={pizza.nome}
                        imagem={pizza.imagem}
                        price={pizza.price}
                        ingredientes={pizza.ingredientes}
                    />
                ))}

            </div>
        </>
    );
};

export default Cardapio;