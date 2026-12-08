import express from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";

const router = express.Router();

// Todas las rutas de watchlist necesitan token
router.use(authenticate);

// Ver la lista: cualquier usuario logueado
router.get("/:userId", (req, res) => {
  const watchlist = getWatchlist(Number(req.params.userId));
  if (!watchlist) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(watchlist);
});

// Agregar película: padre, o hijo en su propia lista
router.post("/:userId/movies", authorizeModification, (req, res) => {
  const { title, genre } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const movie = addMovie(Number(req.params.userId), { title, genre });
  if (!movie) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(201).json(movie);
});

// Modificar película
router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const movie = updateMovie(Number(req.params.userId), Number(req.params.movieId), req.body);
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }
  res.json(movie);
});

// Borrar película
router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
  const ok = deleteMovie(Number(req.params.userId), Number(req.params.movieId));
  if (!ok) {
    return res.status(404).json({ error: "Movie not found" });
  }
  res.json({ message: "Movie removed" });
});

export default router;