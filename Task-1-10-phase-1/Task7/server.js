const express = require("express");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = 3000;
//Validate the Book Info
function validateBook(data, isUpdate = false) {
  const requiredFields = [
    "title",
    "author",
    "category",
    "publishedYear",
    "available",
  ];

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Fileds must be provided into valid JSON Object !";
  }

  for (let field of requiredFields) {
    if (!isUpdate && data[field] === undefined) {
      return `Missing Required Field : ${field}`;
    }
  }

  const fields = isUpdate
    ? requiredFields.filter((field) => data[field] !== undefined)
    : requiredFields;

  if (fields.length === 0) {
    return "At least one field must be provided";
  }

  for (const field of fields) {
    const value = data[field];

    if (field === "title" || field === "author" || field === "category") {
      if (typeof value !== "string" || !value.trim()) {
        return `${field} must be non-empty !`;
      }
    }

    if (field === "publishedYear") {
      if (
        !Number.isInteger(value) ||
        value < 1 ||
        value > new Date().getFullYear()
      ) {
        return "publishedYear Must be Valid Year !";
      }
    }

    if (field === "available" && typeof value !== "boolean") {
      return "Available must be true or false !";
    }
  }
  return null;
}

// Initial book records
let books = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    publishedYear: 1988,
    available: true,
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    publishedYear: 2018,
    available: true,
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    publishedYear: 1997,
    available: false,
  },
  {
    id: 4,
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    category: "Biography",
    publishedYear: 1999,
    available: true,
  },
  {
    id: 5,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fantasy",
    publishedYear: 1937,
    available: true,
  },
];

//test api
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Hello !!" });
});

//api to get all books
app.get("/books", (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error : ${error}`,
    });
  }
});

//api for specific book
app.get("/books/:id", (req, res) => {
  try {
    const reqID = Number(req.params.id);

    if (!Number.isInteger(reqID) || reqID <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const data = books.find((book) => book.id === reqID);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Book Not Found !",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error : ${error}`,
    });
  }
});

//post api to create new book
app.post("/books", (req, res) => {
  try {
    const error = validateBook(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const newBook = {
      ...req.body,
      id: books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1,
    };

    books.push(newBook);
    res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: newBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error : ${error}`,
    });
  }
});

// Put : update existing Obj
app.put("/books/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const book = books.find((b) => b.id === id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const error = validateBook(req.body, true);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error,
      });
    }

    const { id: ignoredId, ...updateData } = req.body;

    Object.assign(book, updateData);

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error : ${error}`,
    });
  }
});

//delete book
app.delete("/books/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    const idx = books.findIndex((b) => b.id === id);

    if (idx === -1) {
      return res.status(404).json({
        success: false,
        message: "Book Not Found !",
      });
    }

    const delBook = books.splice(idx, 1);
    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: delBook[0],
    });
  } catch (error) {}
});

//filter by category
app.get("/books/category/:category", (req, res) => {
  try {
    const category = req.params.category.toLowerCase();

    const filteredBooks = books.filter(
      (b) => b.category.toLowerCase() === category,
    );

    if (filteredBooks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books found in this category",
      });
    }

    res.status(200).json({
      success: true,
      count: filteredBooks.length,
      data: filteredBooks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error : ${error}`,
    });
  }
});

app.listen(PORT, () => {
  console.log(`server running at PORT : ${PORT}`);
});
