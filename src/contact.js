export default function loadContact() {
    const content = document.getElementById("content");

    const contactDiv = document.createElement("div");
    contactDiv.id = "contact-div";

    const headline = document.createElement("h1");
    headline.textContent = "Contact Us";

    const address = document.createElement("p");
    address.textContent = "123 Good Food Drive\nDinersview, NY 12345";
    address.classList.add("contact-info");

    const phoneNumber = document.createElement("p");
    phoneNumber.textContent = "123-456-7890";
    phoneNumber.classList.add("contact-info");

    const onlineAddress = document.createElement("p");
    onlineAddress.textContent = "totallylegit@notfake.com";
    onlineAddress.classList.add("contact-info");

    contactDiv.appendChild(headline);
    contactDiv.appendChild(address);
    contactDiv.appendChild(phoneNumber);
    contactDiv.appendChild(onlineAddress);

    content.appendChild(contactDiv);
}