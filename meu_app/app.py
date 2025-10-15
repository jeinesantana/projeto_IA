from flask import Flask, render_template, request, redirect, url_for, session, flash
import hashlib
import sqlite3

app = Flask(__name__)
app.secret_key = "segredo123"



# Rota de login
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form["email"]
        senha = request.form["senha"]
        senha_hash = hash_password(senha)

        conn = sqlite3.connect("banco.db")
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM usuarios WHERE email=? AND senha=?", (email, senha_hash))
        usuario = cursor.fetchone()
        conn.close()

        if usuario:
            session['login'] = usuario[0]
            return redirect(url_for("chat"))
        else:
            flash("❌ E-mail ou senha incorretos!")
            return redirect(url_for("login"))

    return render_template("login") 

# Rota de cadastro
@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        email = request.form["email"]
        senha = request.form["senha"]
        confirm = request.form["confirm"]

        if senha != confirm:
            flash("❌ As senhas não coincidem!")
            return redirect(url_for("register"))

        senha_hash = hash_password(senha)
        conn = sqlite3.connect("banco.db")
        cursor = conn.cursor()
        try:
            cursor.execute("INSERT INTO usuarios (email, senha) VALUES (?, ?)", (email, senha_hash))
            conn.commit()
        except sqlite3.IntegrityError:
            flash("⚠️ Esse e-mail já está cadastrado!")
            return redirect(url_for("register"))
        finally:
            conn.close()

        return redirect(url_for("login"))

    return render_template("register.html")

# Função para criar tabela de usuários
def init_db():
    conn = sqlite3.connect("banco.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            senha TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

# Função para hash de senha
def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

# Dashboard protegido
@app.route("/dashboard")
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for("login"))
    return render_template("dashboard.html")

# Logout
@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))

if __name__ == "__main__":
    app.run(debug=True)
