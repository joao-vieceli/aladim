import React, { useState } from 'react';
import { Send, FileUp, Lamp, Sparkles } from 'lucide-react';

export default function AladimSystem() {
  const [orientacoes, setOrientacoes] = useState('');
  const [arquivos, setArquivos] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [mostrarMagica, setMostrarMagica] = useState(false);

  const handleFileChange = (e) => {
    const novosArquivos = Array.from(e.target.files);
    setArquivos([...arquivos, ...novosArquivos]);
  };

  const removerArquivo = (index) => {
    setArquivos(arquivos.filter((_, i) => i !== index));
  };

  const handleEnviar = async () => {
    if (!orientacoes.trim() && arquivos.length === 0) {
      setMensagem('Por favor, adicione orientações ou arquivos antes de enviar.');
      return;
    }

    setEnviando(true);
    setMostrarMagica(true);
    setMensagem('');

    try {
      const formData = new FormData();
      formData.append('orientacoes', orientacoes);
      
      arquivos.forEach((arquivo) => {
        formData.append('arquivos', arquivo);
      });

      // Aqui você deve substituir pela URL do seu webhook N8N
      const webhookUrl = 'SUA_URL_DO_N8N_WEBHOOK';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        body: formData,
      });

      setTimeout(() => {
        setMostrarMagica(false);
        if (response.ok) {
          setMensagem('✨ Pedido realizado com sucesso!');
          setOrientacoes('');
          setArquivos([]);
        } else {
          setMensagem('Erro ao enviar. Tente novamente.');
        }
        setEnviando(false);
      }, 2500);

    } catch (error) {
      setTimeout(() => {
        setMostrarMagica(false);
        setMensagem('Erro ao conectar com o servidor. Verifique sua conexão.');
        setEnviando(false);
      }, 2500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 flex items-center justify-center p-4 relative overflow-hidden w-full">
      
      {/* Animação Mágica Overlay */}
      {mostrarMagica && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }
            @keyframes sparkle {
              0%, 100% { opacity: 0; transform: scale(0); }
              50% { opacity: 1; transform: scale(1); }
            }
            @keyframes glow {
              0%, 100% { filter: drop-shadow(0 0 20px rgba(250, 204, 21, 0.6)); }
              50% { filter: drop-shadow(0 0 40px rgba(250, 204, 21, 1)); }
            }
            .float-animation {
              animation: float 2s ease-in-out infinite;
            }
            .glow-animation {
              animation: glow 1.5s ease-in-out infinite;
            }
          `}</style>
          
          {/* Partículas mágicas */}
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-yellow-400"
                style={{
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `sparkle ${Math.random() * 2 + 1}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
          </div>
          
          {/* Círculos concêntricos */}
          <div className="absolute">
            <div className="w-96 h-96 border-4 border-yellow-400 rounded-full opacity-20 animate-ping"></div>
          </div>
          <div className="absolute">
            <div className="w-64 h-64 border-4 border-purple-400 rounded-full opacity-30 animate-ping" style={{ animationDelay: '0.3s' }}></div>
          </div>
          
          {/* Lâmpada central */}
          <div className="relative z-10 flex flex-col items-center">
            
            {/* Sparkles ao redor */}
            <div className="absolute inset-0 flex items-center justify-center">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <Sparkles
                  key={i}
                  className="absolute w-8 h-8 text-yellow-300"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-80px)`,
                    animation: `sparkle 1.5s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              ))}
            </div>
            
            {/* Texto mágico */}
            <div className="mt-80">
              <p className="text-4xl font-bold text-yellow-300 animate-pulse text-center">
                ✨ A Magia Está Acontecendo ✨
              </p>
              <p className="text-xl text-blue-300 text-center mt-2">
                Aguarde enquanto realizamos seu desejo...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Conteúdo Principal */}
      <div className="w-full max-w-4xl relative z-10">
        {/* Header com tema Aladim */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Lamp className="w-12 h-12 text-yellow-400 animate-pulse" />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500">
              Aladim
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-blue-300 text-lg italic">Seus desejos são ordens</p>
        </div>

        {/* Card principal */}
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-3xl shadow-2xl border-2 border-blue-700 p-8">
          {/* Campo de Orientações */}
          <div className="mb-6">
            <label className="block text-yellow-400 text-lg font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Suas Orientações Mágicas
            </label>
            <textarea
              value={orientacoes}
              onChange={(e) => setOrientacoes(e.target.value)}
              placeholder="Descreva seus desejos e orientações aqui..."
              className="w-full h-40 px-4 py-3 bg-black/50 border-2 border-blue-600 rounded-xl text-white placeholder-blue-300/50 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all resize-none"
              disabled={enviando}
            />
          </div>

          {/* Campo de Upload de Arquivos */}
          <div className="mb-6">
            <label className="block text-yellow-400 text-lg font-semibold mb-3 flex items-center gap-2">
              <FileUp className="w-5 h-5" />
              Tesouros (Arquivos)
            </label>
            
            <div className="border-2 border-dashed border-blue-600 rounded-xl p-6 bg-black/30 hover:border-yellow-400 transition-all">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                disabled={enviando}
              />
              <label
                htmlFor="file-upload"
                className={`flex flex-col items-center justify-center ${enviando ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
              >
                <FileUp className="w-12 h-12 text-blue-400 mb-2" />
                <span className="text-blue-300 text-center">
                  Clique para adicionar arquivos ou arraste aqui
                </span>
              </label>
            </div>

            {/* Lista de arquivos */}
            {arquivos.length > 0 && (
              <div className="mt-4 space-y-2">
                {arquivos.map((arquivo, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-blue-950/50 px-4 py-2 rounded-lg border border-blue-700"
                  >
                    <span className="text-blue-200 text-sm truncate flex-1">
                      {arquivo.name}
                    </span>
                    <button
                      onClick={() => removerArquivo(index)}
                      className="text-red-400 hover:text-red-300 ml-2 font-semibold"
                      disabled={enviando}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mensagem de feedback */}
          {mensagem && (
            <div className={`mb-4 p-3 rounded-lg text-center ${
              mensagem.includes('sucesso') 
                ? 'bg-green-900/50 text-green-300 border border-green-700' 
                : 'bg-yellow-900/50 text-yellow-300 border border-yellow-700'
            }`}>
              {mensagem}
            </div>
          )}

          {/* Botão de Enviar */}
          <button
            onClick={handleEnviar}
            disabled={enviando}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-yellow-500/50"
          >
            <Send className="w-6 h-6" />
            <span>{enviando ? 'Realizando...' : 'Realizar Desejo'}</span>
            <Sparkles className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}