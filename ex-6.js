let favoriteBooks = [];

function addFavoriteBook(bookName) {
  // Start coding here !
  //  1. check เงื่อนไขชื่อหนังสือมีคำว่า "Beauty" รวมอยู่ด้วยกันหรือไม่
  if (bookName.includes("Beauty")) {
    // 2. ถ้ามี ให้เพิ่มชื่อหนังสือนั้นลงใน Array favoriteBooks
    favoriteBooks.push(bookName);

  }
};

// Example case
addFavoriteBook("Let Me Tell You What I Mean");
addFavoriteBook("Life Among the Terranauts");
addFavoriteBook("The Beauty of Living Twice");
addFavoriteBook("Black Beauty");
addFavoriteBook("Monstrous Beauty");

console.log(favoriteBooks);