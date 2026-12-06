import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
function timestampHandler(req,res){
  const { date} = req.params;
  let fecha;

  if(!date){
    fecha = new Date();
  }else if (/^\d+$/.test(date)){
    fecha = new Date(Number(date));
  } else {
    fecha = new Date(date);
  }

  if (isNaN(fecha.getTime())){
    return res.json({ error: "Invalid Date"});
  }

  res.json({ unix: fecha.getTime(), utc: fecha.toUTCString()});
}

app.get("/api", timestampHandler);
app.get("/api/:date", timestampHandler);
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
