import catImage from "./cats.jpeg";

const content = document.querySelector(".content")

export const home = () => {
    
    // title div
    const title = document.createElement("div");
    title.classList.add("title");

    const h1 = document.createElement("h1");
    h1.textContent = "Coffee with Darcy, Finn, and Eloise";

    const image = document.createElement("img");
    image.classList.add("cat-picture");
    image.src = catImage;
    image.alt = "Darcy, Finn, and Eloise";

    content.append(title);
    title.append(h1, image);

    // welcome-outer div

    const welcomeOuter = document.createElement("div");
    welcomeOuter.classList.add("welcome-outer");

    const welcomeText = document.createElement("p");
    welcomeText.classList.add("welcome-text");
    welcomeText.textContent = "Welcome to the cafe of Darcy, Finn, and Eloise! We serve all kinds of coffee from all around the world. Our specialties, include lattes and tuna fish sandwiches!"

    content.append(welcomeOuter);
    welcomeOuter.append(welcomeText);

    // hours-outer div

    const hoursOuter = document.createElement("div");
    hoursOuter.classList.add("hours-outer");

    const hoursInner = document.createElement("div");
    hoursInner.classList.add("hours-inner");

    const hours = document.createElement("h3");
    hours.classList.add("hours");
    hours.textContent = "Hours";

    const sunday = document.createElement("p");
    sunday.classList.add("sunday");
    sunday.textContent = "Sunday: 8am - 5pm";
    const monday = document.createElement("p");
    monday.classList.add("monday");
    monday.textContent = "Monday: 8am - 5pm";
    const tuesday = document.createElement("p");
    tuesday.classList.add("tuesday");
    tuesday.textContent = "Tuesday: 8am - 5pm";
    const wednesday = document.createElement("p");
    wednesday.classList.add("wednesday");
    wednesday.textContent = "Wednesday: 8am - 5pm";
    const thursday = document.createElement("p");
    thursday.classList.add("thursday");
    thursday.textContent = "Thursday: 8am - 5pm";
    const friday = document.createElement("p");
    friday.classList.add("friday");
    friday.textContent = "Friday: 8am - 5pm";
    const saturday = document.createElement("p");
    saturday.classList.add("saturday");
    saturday.textContent = "Saturday: 8am - 5pm";

    content.append(hoursOuter);
    hoursOuter.append(hoursInner);
    hoursInner.append(hours, sunday, monday, tuesday, wednesday, thursday, friday, saturday);

    // location-outer div

    const locationOuter = document.createElement("div");
    locationOuter.classList.add("location-outer");

    const locationInner = document.createElement("div");
    locationInner.classList.add("location-inner");

    const h3 = document.createElement("h3");
    h3.textContent = "Location";

    const address = document.createElement("p");
    address.textContent = "1234 Pantaloon Lane, Pemberton, California";

    content.append(locationOuter);
    locationOuter.append(locationInner);
    locationInner.append(h3, address);

    

}