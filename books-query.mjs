import fs from 'fs';

const file = 'books.json';
    // @see https://github.com/bvaughn/infinite-list-reflow-examples/blob/master/books.json

const books = JSON.parse(fs.readFileSync(file, 'utf8'));

// Nombre de livres > 800 pages
const books800 = books.filter(book => book.pageCount >= 800);
console.log("Nombre de livres de plus de 800 pages : "+ books800.length + "\n");

// Titre de livres > 800 pages
console.log("Titres des livres de plus de 800 pages : \n" +
    books800
        .map(book => book.title) 
        .map(titre => "- "+ titre + "\n") 
        .join("")
); 

// Nombre de livres catégorie "internet"
const internetBooks = books.filter(book => book.categories.map(c => c.toLowerCase()).includes("internet")); 
console.log("Nombre de livres catégorie Internet : " + internetBooks.length + "\n");

// Total des pages des livres catégorie "internet"
console.log("Total des pages des livres de la catégorie Internet : "+ internetBooks.reduce((sum, pages) => sum + pages.pageCount, 0)+"\n");

// Toutes les catégories utilisées
const listeCategorie = books.map(book => book.categories.map(c => c.toLowerCase())); // Récupérer la liste des catégories 
const listeCategorieAplati= listeCategorie.flat(); // Aplatir le tableaux des catégories
const listeCategorieSansDoublon = Array.from(new Set(listeCategorieAplati)); // enlever les doublons
console.log("Catégories utilisées : \n" +
    listeCategorieSansDoublon
        .map(categorie => "-" + categorie + "\n")
        .join("")
);

// Tous les livres qui ont JavaScript dans le titre
const javascriptBooks = books.filter(book => book.title.includes("javascript")); 
console.log("Livres comportant Javascript dans le titre : \n" + 
    javascriptBooks
        .map(book => book.title)
        .map(titre => "-" + titre + "\n")
        .join("")
);

