class LibraryItem{
    constructor(title,id,isAvailable = true){
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkOut(){
        if (this.isAvailable) {
            this.isAvailable = false;
            return `${this.title} has been checked out.`;
        }
        return `${this.title} is not available.`;      
    }

    returnItem(){
        this.isAvailable = true;
        return `${this.title} has been returned.`;
    }

    getStatus() {
        return this.isAvailable ? "Available" : "Not Available";
    }

}

class Book extends LibraryItem{
    constructor(title, id, isAvailable,author,genre){
        super(title,id,isAvailable);
        this.author = author;
        this.genre = genre;
    }

    getDetails() {
        return `Book: ${this.title} by ${this.author}, Genre:${this.genre}`;
                                                            
    }
        

}

class DVD extends LibraryItem{
    constructor(title, id, isAvailable,director,duration){
        super(title,id,isAvailable);
        this.director = director;
        this.duration = duration;
    }

     getDuration() {
        return `${this.title} is ${this.duration} minutes long.`;
    }

    getDetails(){
        return `DVD: ${this.title}, Directed by ${this.director},Duration: ${this.duration} minutes`;
    }
}

class Magazine extends LibraryItem{
    constructor(title, id, isAvailable,issueNumber,publisher){
        super(title,id,isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }

    getDetails(){
        return `Magazine: ${this.title}, Issue: ${this.issueNumber},Published by ${this.publisher}`;

    }
}

const book1 = new Book(
    "Harry Potter",
    101,
    true,
    "J.K. Rowling",
    "Fantasy"
);

const dvd1 = new DVD(
    "Inception",
    201,
    true,
    "Christopher Nolan",
    148
);

const magazine1 = new Magazine(
    "National Geographic",
    301,
    true,
    202,
    "National Geographic Society"
);

console.log(book1.checkOut());

console.log(book1.getStatus());

console.log(book1.returnItem());

console.log(book1.getStatus());

console.log(book1.getDetails());


console.log(dvd1.getDetails());

console.log(dvd1.getDuration());

console.log(magazine1.getDetails());

