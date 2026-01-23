import { type ReactNode, createContext } from "react";
import { useState, useEffect } from "react";
import { api } from "../services/api";

// Define o formato (contrato) do contexto de autenticação
type AuthContext = {
  // Indica se o app ainda está carregando os dados da sessão
  isLoading: boolean;

  // Sessão atual do usuário (ou null se não estiver logado)
  session: null | UserAPIResponse;

  // Função para salvar os dados do usuário/token (login) - void pois não retorna nada, só executa
  save: (data: UserAPIResponse) => void;

  // Função para remover os dados (logout)
  remove: () => void;
};

// Chave base usada no localStorage
const LOCAL_STORAGE_KEY = "@refund";

// Cria o contexto de autenticação
// O "as AuthContext" é usado para tipar o contexto
export const AuthContext = createContext({} as AuthContext);

// Componente Provider que vai envolver a aplicação
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<null | UserAPIResponse>(null); // Estado que guarda a sessão do usuário
  const [isLoading, setIsLoading] = useState(true); // Estado que indica se o carregamento inicial está acontecendo

  // Função chamada quando o usuário faz login
  function save(data: UserAPIResponse) {
    // Salva os dados do usuário no localStorage
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY}:user`,
      JSON.stringify(data.user),
    );

    // Salva o token no localStorage
    localStorage.setItem(`${LOCAL_STORAGE_KEY}:token`, data.token);

    // Define o token no header padrão do axios
    // Assim todas as requisições futuras já vão autenticadas
    api.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;

    // Atualiza o estado da sessão no React
    setSession(data);
  }

  // Função chamada no logout
  function remove() {
    // Remove a sessão do estado
    setSession(null);
    // Remove os dados do localStorage
    localStorage.removeItem(`${LOCAL_STORAGE_KEY}:user`);
    localStorage.removeItem(`${LOCAL_STORAGE_KEY}:token`);
    // Redireciona o usuário para a página inicial
    window.location.assign("/");
  }

  // Função que carrega o usuário ao iniciar a aplicação
  function loadUser() {
    // Busca os dados salvos no localStorage
    const user = localStorage.getItem(`${LOCAL_STORAGE_KEY}:user`);
    const token = localStorage.getItem(`${LOCAL_STORAGE_KEY}:token`);

    // Se existir token e usuário salvos
    if (token && user) {
      // Configura o token no header do axios
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // Restaura a sessão no estado do React
      setSession({
        token,
        user: JSON.parse(user),
      });
    }
    // Finaliza o carregamento inicial
    setIsLoading(false);
  }

  // useEffect executado uma única vez quando o Provider é montado
  useEffect(() => {
    loadUser();
  }, []);

  // Retorna o Provider com os valores que ficarão disponíveis
  // para qualquer componente que usar o AuthContext
  return (
    <AuthContext.Provider value={{ session, save, isLoading, remove }}>
      {children}
    </AuthContext.Provider>
  );
}
