const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(cors());
app.use(express.json());

const SUPABASE_URL = "https://jrtlqmxyhwrptnilymbh.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpydGxxbXh5aHdycHRuaWx5bWJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MTEwNjUsImV4cCI6MjA4MDM4NzA2NX0.Z-KofDENcJVBsLuWfdw_nfJEfzUuV8JqHFJwMavm3Jw";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

app.get("/usuarios", async (req, res) => {
  const { data, error } = await supabase.from("usuarios").select("*").order("id", { ascending: true });
  if (error) return res.status(400).json({ error });
  res.json(data);
});

app.post("/usuarios", async (req, res) => {
  const { nome, email, senha, tokenExpo } = req.body;
  if (!nome || !email || !senha) return res.status(400).json({ error: "Preencha todos os campos." });

  const { data, error } = await supabase
    .from("usuarios")
    .insert([{ nome, email, senha, tokenexpo: tokenExpo || null }])
    .select();

  if (error) return res.status(400).json({ error });
  res.json({ sucesso: true, usuario: data[0] });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor ativo em http://localhost:3000");
});
