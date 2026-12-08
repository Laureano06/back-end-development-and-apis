export function authorizeModification(req, res, next) {
  const { role, id } = req.user;
  const esPadre = role === "parent";
  const esHijoConSuLista = role === "child" && String(req.params.userId) === String(id);

  if (!esPadre && !esHijoConSuLista) {
    return res.status(403).json({ error: "Access denied" });
  }
  next();
}