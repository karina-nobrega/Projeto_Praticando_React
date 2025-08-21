import { Navigate, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="col">
      <div className="col-auto">
        <p>Praticando React + Vite</p>
      </div>
      <div className="col">
        <button className="btn btn-outline" onClick={() => {
          navigate("/cadastro");
        }}
        >
          Cadastrar
        </button>
      </div>
    </div>
  );
};

export default Home;