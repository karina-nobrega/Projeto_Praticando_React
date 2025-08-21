import { useState } from "react";
import imagem01 from "../../assets/imagem01.jpg";
import imagem02 from "../../assets/imagem02.jpg";
import imagem03 from "../../assets/imagem03.jpg";

const Cadastro = () => {

  const [dadosCadastro, setDadosCadastro] = useState({
    nome: "",
    sobrenome: "",
    email: "",
    senha: "",
    termos: false,
  })
  const [validarDados, setValidarDados] = useState({
    nome: null,
    sobrenome: null,
    email: null,
    senha: null,
    termos: false,
  })

  const [setMostrarAlertaErro] = useState(false)

  const validateRequired = (value, minLength = 1) =>
    value && value.toString().trim().length >= minLength;

  const validarEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const validarSenha = (value, minLength = 8) => {
    const regex = new RegExp(
      `^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{${minLength},}$`
    );
    return regex.test(value);
  }

  const validarTodosDados = async () => {
    let isInvalido = false;
    let camposInvalidos = validarDados;

    if (!validateRequired(dadosCadastro.nome)) {
      camposInvalidos.nome = false;
      isInvalido = true;
    }
    if (!validateRequired(dadosCadastro.sobrenome)) {
      camposInvalidos.sobrenome = false;
      isInvalido = true;
    }
    if (!validarEmail(dadosCadastro.email)) {
      camposInvalidos.email = false;
      isInvalido = true;
    }
    if (!validarSenha(dadosCadastro.senha)) {
      alert("A senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial.");
    }

    setValidarDados({ ...validarDados, camposInvalidos });
    return !isInvalido;
  }

  const salvarDados = async () => {
    if (await validarTodosDados()) {
      console.log("JSON para API:", JSON.stringify(dadosCadastro));
      alert("Cadastro realizado com Sucesso!");
    } else {
      setMostrarAlertaErro(true);
    }
  }

  // #endregion

  return (
    <>
      <div className="container-fluid overflow-hidden" >
        <div className="row h-100">
          {/* Coluna da imagem */}
          <div className="col-md-6 d-none d-md-flex flex-column justify-content-end align-items-center p-0">

            <div
              id="carouselExample"
              className="carousel slide w-100 h-80"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner h-100">
                <div className="carousel-item active h-100">
                  <img src={imagem01} className="d-block w-100 h-100 object-fit-cover" alt="Slide 1" style={{ maxHeight: "100vh" }} />
                </div>
                <div className="carousel-item h-100">
                  <img src={imagem02} className="d-block w-100 h-100 object-fit-cover" alt="Slide 2" style={{ maxHeight: "100vh" }} />
                </div>
                <div className="carousel-item h-100">
                  <img src={imagem03} className="d-block w-100 h-100 object-fit-cover" alt="Slide 3" style={{ maxHeight: "100vh" }} />
                </div>
              </div>

              {/* Botões para trocar as imagens */}
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Anterior</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Próximo</span>
              </button>
            </div>
          </div>

          {/* Coluna do formulário */}
          <div className="col-md-6 vh-100 d-flex align-items-center justify-content-center bg-dark text-light ">
            <div className="w-75 justify-content-center">
              <h1 className="text-center" >Criar uma conta</h1>
              <p className="text-center">
                Você já tem uma conta?{" "}
                <a href="#" className="text-decoration-none text-light">
                  Entrar
                </a>
              </p>

              <form>
                {/* Linha Nome e Sobrenome */}
                <div className="row mb-3 gap-3">
                  <div className="col">
                    <input
                      type="text"
                      className="form-control"
                      value={dadosCadastro.nome}
                      onChange={(value) => {
                        setDadosCadastro({
                          ...dadosCadastro,
                          nome: value,
                        })
                      }}
                      placeholder="Nome" />
                  </div>
                  <div className="col">
                    <input
                      type="text"
                      value={dadosCadastro.sobrenome}
                      className="form-control"
                      onChange={(value) => {
                        setDadosCadastro({
                          ...dadosCadastro,
                          sobrenome: value,
                        })
                      }}
                      placeholder="Sobrenome"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Email"
                    value={dadosCadastro.email}
                    isCorrect={validarDados.email}
                    onChange={(e) => {
                      setDadosCadastro({
                        ...dadosCadastro,
                        email: e.target.value,
                      });
                    }}
                    onBlur={() => {
                      setValidarDados({
                        ...validarDados,
                        email: validarEmail(dadosCadastro.email),
                      });
                    }}
                  />
                </div>

                {/* Senha */}
                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Senha"
                    value={dadosCadastro.senha}
                    isCorrect={validarDados.senha}
                    isPassword={true}
                    onChange={(value) => {
                      setDadosCadastro({
                        ...dadosCadastro,
                        senha: value,
                      });
                    }}
                    onBlur={() => {
                      if (
                        dadosCadastro.senha.length > 0
                      ) {
                        const senhaValida = validarSenha(dadosCadastro.senha);

                        setValidarDados({
                          ...validarDados,
                          senha: senhaValida,
                        });

                        if (!senhaValida) {
                          alert(
                            "A senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial."
                          );
                        }
                      }
                    }}
                  />
                </div>

                {/* Checkbox */}
                <div className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" id="terms" />
                  <label className="form-check-label" htmlFor="terms">
                    Eu aceito os{" "}
                    <a href="#" className="text-decoration-none">
                      Termos e Condições
                    </a>
                  </label>
                </div>

                {/* Botão principal */}
                <div className="d-grid mb-3">
                  <button type="submit" className="btn btn-primary" onClick={() => {
                    salvarDados()
                  }}
                  >
                    Criar conta
                  </button>
                </div>

                <p className="text-center">Registrar com</p>

                {/* Botões sociais */}
                <div className="d-flex justify-content-center gap-2">
                  <button type="button" className="btn btn-outline-light">
                    Google
                  </button>
                  <button type="button" className="btn btn-dark">
                    Apple
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};


export default Cadastro;