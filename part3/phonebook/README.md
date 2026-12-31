# Phonebook backend

Hosted application: https://phonebook-backend-ktw0.onrender.com

## Endpoints

Base URL (local): http://localhost:3001  
Base URL (hosted): https://phonebook-backend-ktw0.onrender.com

### Get all persons
- **GET** `/api/persons`
- Returns a JSON array of all phonebook entries.

URL: https://phonebook-backend-ktw0.onrender.com/api/persons

### Get a single person
- **GET** `/api/persons/:id`
- Returns the person with the given `id`.
- Responds with `404 Not Found` if the person does not exist.

URL: https://phonebook-backend-ktw0.onrender.com/api/persons/3

### Get phonebook info
- **GET** `/info`
- Returns an HTML page with the number of people in the phonebook and the time of the request.

URL: https://phonebook-backend-ktw0.onrender.com/info

### Add a person
- **POST** `/api/persons`
- Creates a new phonebook entry.
- Request body must be JSON with the following fields:
  - `name` (string, required, must be unique)
  - `number` (string, required)

URL: https://phonebook-backend-ktw0.onrender.com/api/persons

Do not forget to attach payload.

Successful requests return the created person object (including a generated `id`).  
Invalid requests return `400 Bad Request` with an error message, for example:
- `{"error":"missing name"}`
- `{"error":"name already exists"}`
- `{"error":"missing number"}`

### Delete a person
- **DELETE** `/api/persons/:id`
- Deletes the person with the given `id`.
- Responds with `204 No Content` (also when the person is not found).

URL: https://phonebook-backend-ktw0.onrender.com/api/persons/2920829567587631
