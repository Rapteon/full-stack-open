const express = require("express");
const morgan = require("morgan");

const app = express();

app.use(express.json());
app.use(express.static('dist'));

morgan.token('body', (req) => JSON.stringify(req.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body', {skip: (req, res) => req.method !== 'POST'}));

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
    const isValidName = (person) => {
      const alreadyExists = (name) => {
        return Boolean(persons.find((p) => p.name === name));
      };
      if (!Object.hasOwn(person, "name")) {
        return { valid: false, reason: "missing name" };
      }
      if (typeof person.name !== "string") {
        return { valid: false, reason: "expected a string name" };
      }
      if (alreadyExists(person.name)) {
        return { valid: false, reason: "name already exists" };
      }
      return { valid: true, reason: "" };
    };

    const isValidNumber = (person) => {
      if (!Object.hasOwn(person, "number")) {
        return { valid: false, reason: "missing number" };
      }
      if (typeof person["number"] !== "string") {
        return { valid: false, reason: "number should be a string" };
      }
      return { valid: true, reason: "" };
    };

    const nameValidity = isValidName(person);
    if (!nameValidity.valid) {
      return nameValidity;
    }

    const numberValidity = isValidNumber(person);
    if (!numberValidity.valid) {
      return numberValidity;
    }

    return { valid: true, reason: "" };
  };
  const person = request.body;

  const personValidity = isValidPerson(person);
  if (!personValidity.valid) {
    return response.status(400).json({ error: personValidity.reason });
  }

  const newPerson = { ...person, id: generateId() };
  persons.push(newPerson);
  return response.json(newPerson);
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
