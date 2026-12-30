//1 hr 30 min

const http = require("http");

const productData = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
  },
  {
    id: 2,
    name: "Mobile",
    price: 25000,
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
  },
];

const server = http.createServer((req, res) => {
  if (req.method == "GET" && req.url == "/") {

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Hello !");

  } else if (req.method == "GET" && req.url == "/products") {

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(productData));

  } else if (req.method == "POST" && req.url == "/contact") {

    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {

        const contactData = JSON.parse(body);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            success: true,
            message: "Contact form submitted successfully!",
            receivedData: contactData,
          }),
        );
      } catch (error) {
        
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            success: false,
            message: "Invalid JSON Format",
          }),
        );
      }
    });
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        success: false,
        message: "404 - Route Not Found",
      }),
    );
  }
});

server.listen(3000, () => {
  console.log("Server Started");
});
