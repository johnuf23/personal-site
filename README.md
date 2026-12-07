# Personal Site

This repository is for my personal site. Created with Typescript, React, and Vite. Hosted on Cloudflare.


## Purpose

This website serves as a developer and photography portfolio, as well as an additional hub for my resume, professional links, and games I have made and will make.


## Home Page

On my home page below the About Me section, I made a grid layout of ProjectCards, which are each their own individual component. The cards provide an overview of each of my personal project's main features and what technology I used to create them, and if the user wants to know more detailed information, they can click on the card to be redirected to a unique page. The information on the project cards are dynamically loaded on runtime through my projects.json file, where each project implements an interface with a unique id, name, url (for Linking to new pages), a description, and an image.

The Header and the Sidebar are each relatively simple components. The Header just contains an extra link to go to the Home page and a Contact nav to a page with my contact information. Additionally, clicking the logo on the top left redirects to the Home page as well. The Sidebar has some quick links to the most important professional-related links, as well as an external link to one of my game projects, and an internal link to my photography portfolio.

When you navigate to a new page, for example the Contact page, the Header and the Sidebar remain there, and the content in this main section is the only thing to change.


## Pages

When I click on the page for my first project, it redirects to a detailed overview of my first published game. I include an external link to play the game on itch.io, an overview of the project along with some gameplay screenshots, and some relevant technical aspects regarding the project's creation.

The other pages for my programming projects are similarly laid out. Clicking on the Personal Site tab does nothing. In projects.json, the url property for the Pesronal Site ProjectCard has an empty string, and on the ProjectCard.tsx file, I check if the url is not empty first, and if not empty, I use the Link from react-router-dom to go to the extension.

The Photography Portfolio is similar but has multiple sections, one for each type of photo. Right now, I just have a sports section and a miscellaneous section but I will likely add more in the future. This page fetches data for each photo from the photos.json whenever the PhotosPage is loaded, where each photo implements a PhotoData interface. Each PhotoData comes with an id, a category, a description, and of course an image and alt. The PhotosPage filters each type of photo into a list based on its category from the json file and populates it by order of its id.

Then, to make the visuals reusable, I made a PhotoFigure component that uses the PhotoData interface, where each photo automatically places its description just below it and within the white border.


## Appearance

If I make the window narrower, the images adjust their size automatically. The Header and Sidebar maintain their size and the contents of the Header reduce their gap until there's no more space. On the home page, the projects adapt to the size and will at minimum go to two projects per row. One notable bit of background CSS that I found online at https://www.gradientmagic.com/collection/subtlebg_light is this graph paper background on each card.


## Hosting

The site exists on my GitHub which is connected directly to Cloudflare. Every time I push a new change to main it builds & deploys automatically.