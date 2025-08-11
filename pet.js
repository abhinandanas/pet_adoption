const express = require('express');
const app = express();
app.use(express.json());

const pets = [
  {
    id: 1,
    name: "Charlie",
    type: "Dog",
    age: "3 months",
    breed: "Golden Retriever",
    fun_fact: "Charlie loves playing fetch and splashing in kiddie pools!",
    image: "https://t4.ftcdn.net/jpg/02/90/84/47/360_F_290844781_V4hoIL3E291xvY5nEL7NCaWIoCIQxHfI.jpg"
  },
  {
    id: 2,
    name: "Luna",
    type: "Cat",
    age: "2 months",
    breed: "Tabby Cat",
    fun_fact: "Luna can open cabinet doors and hide your socks!",
    image: "https://images.unsplash.com/photo-1567519247585-bf11c3b6bdeb?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0"
  },
  {
    id: 3,
    name: "Rocky",
    type: "Dog",
    age: "4 months",
    breed: "German Shepherd",
    fun_fact: "Rocky knows over 10 commands and loves belly rubs!",
    image: "https://cdn.shopify.com/s/files/1/2456/1591/files/brodie_gsd_large.JPG?v=1588952618"
  },
  {
    id: 4,
    name: "Daisy",
    type: "Cat",
    age: "3 months",
    breed: "Persian",
    fun_fact: "Daisy naps in sunbeams and chirps at birds through the window!",
    image: "https://static.vecteezy.com/system/resources/thumbnails/022/640/897/small/cat-vibrant-cute-loveable-beautiful-gorgeous-photo.jpg"
  }
];

let nextAdoptionId = 7000;
const adoptions = [];

// API 1: GET /pets — list basic info of all pets 
app.get('/pets', (req, res) => {
  const list = pets.map(({ id, name, type, image }) => ({ id, name, type, image }));
  res.json(list);
});

// === API 2: GET /pets/:id — get full details of a pet ===
app.get('/pets/:id', (req, res) => {
  const petId = parseInt(req.params.id);
  const pet = pets.find(p => p.id === petId);
  if (!pet) {
    return res.status(404).json({ error: "Pet not found" });
  }
  res.json(pet);
});

const mockAuth = (req, res, next) => {
  req.user = { id: 1, name: "Mock User" }; 
  next();
};

// === API 3: POST /adopt — adoption request ===
app.post('/adopt', mockAuth, (req, res) => {
  const { pet_id, applicant_name, email, reason } = req.body;

  if (!pet_id || !applicant_name || !email || !reason) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const pet = pets.find(p => p.id === pet_id);
  if (!pet) {
    return res.status(400).json({ error: "Invalid pet_id" });
  }

  const newAdoption = {
    adoption_id: ++nextAdoptionId,
    pet_id,
    applicant_name,
    email,
    reason,
    status: "pending_review"
  };

  adoptions.push(newAdoption);

  res.json({
    adoption_id: newAdoption.adoption_id,
    status: newAdoption.status,
    message: "Your adoption request has been received!"
  });
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server started at http://localhost:3000");
});
