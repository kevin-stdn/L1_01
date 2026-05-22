
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/index", {
    retorno: null,
    valores: {
      nome: "",
      idade: "",
    },
  });
});

router.post("/categoria", (req, res) => {
  const idade = Number(req.body.idade);
  const nome = req.body.nome;
  let categoria = "";

  if (idade >= 5 && idade <= 7) {
    categoria = "Infantil A";
  } else if (idade >= 8 && idade <= 10) {
    categoria = "Infantil B";
  } else if (idade >= 11 && idade <= 13) {
    categoria = "Juvenil A";
  } else if (idade >= 14 && idade <= 17) {
    categoria = "Juvenil B";
  } else {
    categoria = "Sênior";
  }

  const resultadoJson = {
    nome: nome,
    idade: req.body.idade,
    categoria: categoria,
  };

  res.render("pages/index", {
    retorno: resultadoJson,
    valores: {
      nome: nome,
      idade: req.body.idade,
    },
  });
});

module.exports = router;
