export default function loadHome() {
    const content = document.getElementById("content");

    const homeDiv = document.createElement("div");
    homeDiv.id = "home-div";

    const headline = document.createElement("h1");
    headline.textContent = "Welcome to Kate's Kitchen";
    headline.classList.add("headline");
    headline.id = "home-headline";

    const description = document.createElement("p");
    description.textContent = "The best comfort food in town.  Fresh ingredients, cozy atmosphere, unforgettable flavor.";
    description.id = "home-description";

    const image = document.createElement("img");
    image.src = "https://picsum.photos/400/250";
    image.alt = "Restaurant image";
    image.classList.add("home-image");
    image.id = "home-image";

    homeDiv.appendChild(headline);
    homeDiv.appendChild(image);
    homeDiv.appendChild(description);

    content.appendChild(homeDiv);
}
