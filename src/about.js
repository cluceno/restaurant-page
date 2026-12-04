export const about = () => {
    const content = document.querySelector(".content");
    const aboutContainer = document.createElement("div");

    aboutContainer.classList.add("about-container");
    const title = document.createElement("h2");
    title.textContent = "About:";
    const description = document.createElement("p");
    description.textContent = 'We are a cozy, cat-inspired cafe dedicated to serving delicious coffee and treats, inspired by our three beloved resident felines: Finn, Darcy, and Eloise. Whether you\'re looking for a bold coffee, a cozy sweet treat, or a spiced specialty drink, we\'ve got something for every feline lover. Come sit back, relax, and find your favorite among our signature "Feline Flight" flavors!';

    aboutContainer.append(title, description);
    content.append(aboutContainer);
}