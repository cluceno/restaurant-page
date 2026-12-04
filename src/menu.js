

export const menu = () => {
    const content = document.querySelector(".content");
    
    // create price
    const price = document.createElement("p");
    price.textContent = "Price: $5.00"

    // create menu container
    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    // create darcy-container
    const darcyContainer = document.createElement("div");
    darcyContainer.classList.add("card");
    const darcyDescription = document.createElement("h4");
    darcyDescription.textContent = 'Darcy Latte: The "Grey & White Fluff" (Sweet & Cozy).';
    const darcyFlavor = document.createElement("p");
    darcyFlavor.textContent = 'Flavor Profile: A rich, dark mocha made with velvety dark chocolate, a touch of blackberry syrup, and black cocoa powder.';

    darcyContainer.append(darcyDescription, darcyFlavor, price);

    // create finn-container
    const finnContainer = document.createElement("div");
    finnContainer.classList.add("card");
    const finnDescription = document.createElement("h4");
    finnDescription.textContent = "Flavor Profile: A rich, dark mocha made with velvety dark chocolate, a touch of blackberry syrup, and black cocoa powder.";
    const finnFlavor = document.createElement("p");
    finnFlavor.textContent = "Flavor Profile: A rich, dark mocha made with velvety dark chocolate, a touch of blackberry syrup, and black cocoa powder.";

    finnContainer.append(finnDescription, finnFlavor, price);

    //create eloise-container
    const eloiseContainer = document.createElement("div");
    eloiseContainer.classList.add("card");
    const eloiseDescription = document.createElement("h4");
    eloiseDescription.textContent = 'Eloise Latte: The "Spiced Tiger Striped" (Zesty & Petite)';
    const eloiseFlavor = document.createElement("p");
    eloiseFlavor.textContent = 'Flavor Profile: A marbled vanilla and white chocolate latte with a hint of lavender, made extra frothy with "fluffy" steamed oat milk.';

    eloiseContainer.append(eloiseDescription, eloiseFlavor, price);

    menuContainer.append(darcyContainer, finnContainer, eloiseContainer);
    content.append(menuContainer);
}