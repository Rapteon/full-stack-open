const express = require("express");

const app = express();

app.use(express.json());

const persons = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

app.get("/api/persons", (request, response) => {
  response.send(persons);
});

app.get("/info", (request, response) => {
  const timestamp = Date.now();
  const personInfo = `Phonebook has info for ${persons.length} people`;
  response.send(`<p>${personInfo}</p><p>${new Date(timestamp)}</p>`);
});

app.get("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = persons.find((p) => p.id == id);
  if (!person) {
    response.sendStatus(404);
  }
  response.json(person);
});

app.delete("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const personIndex = persons.findIndex((p) => p.id === id);
  // If person has been found.
  if (personIndex !== -1) {
    persons.splice(personIndex, 1);
  }
  return response.sendStatus(204);
});

app.post("/api/persons", (request, response) => {
  const generateId = () => {
    const MAX_INT = Number.MAX_SAFE_INTEGER;
    return String(Math.floor(Math.random() * MAX_INT));
  };

  const isValidPerson = (person) => {
    return (
      Object.hasOwn(person, "name") &&
      Object.hasOwn(person, "number") &&
      typeof person.name === "string" &&
      typeof person.number === "string"
    );
  };
  const person = request.body;

  if (!isValidPerson(person)) {
    response.sendStatus(400);
  }
  persons.push({
    ...person,
    id: generateId(),
  });
  response.sendStatus(200);
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
