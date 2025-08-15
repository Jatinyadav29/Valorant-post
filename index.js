const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidV4 } = require("uuid");
const methodOverride = require("method-override");
const { url } = require("inspector");

let port = 8080;
let like = app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

let posts = [
  {
    id: uuidV4(),
    img: "https://cdn.oneesports.gg/cdn-data/2024/06/Valorant_Abyss_Omen_TeaserImage.jpg",
    content:
      "The air grows colder as shadows stretch across the walls—he's near. Omen moves unseen, a ghost in the silence, watching from the veil. You thought he was gone… but the dark never truly leaves.",
  },
  {
    id: uuidV4(),
    img: "https://cdn.oneesports.gg/cdn-data/2023/09/Valorant_Sova_Sunset_CinematicTrailer.jpg",
    content:
      "Eyes sharp, bow steady. Sova never misses his mark—every arrow finds its truth, and every enemy finds their fate. The hunt is on, and no one escapes his sight.",
  },
  {
    id: uuidV4(),
    img: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/1a4505172542037.6480d1d04b82c.png",
    content:
      "Every secret has a price, and Cypher always collects. With eyes everywhere and traps in every shadow, there’s nowhere to hide from his watchful gaze. In his city of surveillance, you’re already caught.",
  },
];

app.listen(port, () => {
  console.log(`Listening to the port ${port}`);
});

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let { img, content } = req.body;
  let id = uuidV4();
  posts.push({ id, img, content });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("details.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => id === p.id);
  post.content = newContent;
  console.log(post);
  res.render("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.render("/posts");
});
