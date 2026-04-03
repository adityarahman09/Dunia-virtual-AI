import React, { useState, useEffect, useRef } from 'react';
import { Chess } from 'chess.js';
import { X, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import StockfishWorker from 'stockfish.js/stockfish.js?worker';

interface ChessGameProps {
  onClose: () => void;
  onNpcMove: (playerMove: string, npcMove: string) => void;
  onGameOver: (result: string) => void;
  messages: Array<{ role: 'user' | 'model'; text: string; timestamp: Date; isHidden?: boolean }>;
  onSendMessage: (msg: string) => void;
  npcName: string;
  isLoading?: boolean;
}

const getPieceSymbol = (type: string) => {
  switch (type) {
    case 'k': return '♚';
    case 'q': return '♛';
    case 'r': return '♜';
    case 'b': return '♝';
    case 'n': return '♞';
    case 'p': return '♟';
    default: return '';
  }
};

const ChessGame: React.FC<ChessGameProps> = ({ onClose, onNpcMove, onGameOver, messages, onSendMessage, npcName, isLoading }) => {
  const [game, setGame] = useState(new Chess());
  const [isNpcThinking, setIsNpcThinking] = useState(false);
  const [playerColor, setPlayerColor] = useState<'w' | 'b' | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(20);
  const [chatInput, setChatInput] = useState('');
  const [moveFrom, setMoveFrom] = useState<string | null>(null);
  const [npcMoveFrom, setNpcMoveFrom] = useState<string | null>(null);
  const [validMoves, setValidMoves] = useState<string[]>([]);
  const [mobileTab, setMobileTab] = useState<'board' | 'chat'>('board');
  const [moveError, setMoveError] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const engineRef = useRef<Worker | null>(null);

  useEffect(() => {
    engineRef.current = new StockfishWorker();
    engineRef.current.postMessage('uci');
    
    return () => {
      if (engineRef.current) {
        engineRef.current.terminate();
      }
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const makeEngineMove = (currentGame: Chess) => {
    if (!engineRef.current) return;
    
    setIsNpcThinking(true);
    
    const onMessage = (e: MessageEvent) => {
      const msg = e.data;
      if (typeof msg === 'string' && msg.startsWith('bestmove')) {
        const moveStr = msg.split(' ')[1];
        if (moveStr) {
          const from = moveStr.substring(0, 2);
          const to = moveStr.substring(2, 4);
          const promotion = moveStr.length > 4 ? moveStr.substring(4, 5) : undefined;
          
          setNpcMoveFrom(from);
          
          setTimeout(() => {
            const npcGameCopy = new Chess(currentGame.fen());
            try {
              const move = npcGameCopy.move({ from, to, promotion });
              if (move) {
                setGame(npcGameCopy);
                setLastMove({ from, to });
                setHistory(prev => [...prev, `${npcName}: ${move.san}`]);
                
                // Get the last player move for the callback
                const historyArr = currentGame.history({ verbose: true });
                const lastPlayerMove = historyArr.length > 0 ? historyArr[historyArr.length - 1].san : '';
                
                onNpcMove(lastPlayerMove, move.san);
                
                if (npcGameCopy.isGameOver()) {
                  handleGameOver(npcGameCopy);
                }
              }
            } catch (err) {
              console.error("Engine move error:", err);
            }
            setNpcMoveFrom(null);
            setIsNpcThinking(false);
          }, 100);
        } else {
          setIsNpcThinking(false);
        }
        
        if (engineRef.current) {
          engineRef.current.onmessage = null;
        }
      }
    };
    
    engineRef.current.onmessage = onMessage;
    engineRef.current.postMessage(`position fen ${currentGame.fen()}`);
    // Depth 10 is 5 full moves ahead. It is much faster than depth 15 while still being very strong.
    engineRef.current.postMessage('go depth 10');
  };

  // Set skill level and make first move if black
  useEffect(() => {
    if (playerColor && engineRef.current) {
      engineRef.current.postMessage(`setoption name Skill Level value ${selectedLevel}`);
      if (playerColor === 'b' && game.history().length === 0) {
        makeEngineMove(game);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerColor]);

  function handleGameOver(currentGame: Chess) {
    if (currentGame.isCheckmate()) {
      const winner = currentGame.turn() === 'w' ? 'b' : 'w';
      onGameOver(winner === playerColor ? 'Pemain Menang (Skakmat)' : 'NPC Menang (Skakmat)');
    } else if (currentGame.isDraw()) {
      onGameOver('Seri (Draw)');
    }
  }

  function getMoveOptions(square: string) {
    const moves = game.moves({
      square: square as any,
      verbose: true,
    });
    if (moves.length === 0) {
      setValidMoves([]);
      return false;
    }
    setValidMoves(moves.map(m => m.to));
    return true;
  }

  function onSquareClick(square: string) {
    if (isNpcThinking || game.turn() !== playerColor) return;

    if (!moveFrom) {
      const hasMoveOptions = getMoveOptions(square);
      if (hasMoveOptions) setMoveFrom(square);
      return;
    }

    if (square === moveFrom) {
      setMoveFrom(null);
      setValidMoves([]);
      return;
    }

    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({
        from: moveFrom,
        to: square,
        promotion: 'q',
      });

      if (move === null) {
        const hasMoveOptions = getMoveOptions(square);
        if (hasMoveOptions) {
          setMoveFrom(square);
          setMoveError(null);
        } else {
          setMoveFrom(null);
          setValidMoves([]);
          setMoveError("Langkah tidak sah!");
          setTimeout(() => setMoveError(null), 1500);
        }
        return;
      }

      setGame(gameCopy);
      setLastMove({ from: moveFrom, to: square });
      setHistory(prev => [...prev, `Pemain: ${move.san}`]);
      setMoveFrom(null);
      setValidMoves([]);
      setMoveError(null);
      
      if (gameCopy.isGameOver()) {
        handleGameOver(gameCopy);
        return;
      }

      makeEngineMove(gameCopy);

    } catch (e) {
      setMoveFrom(null);
      setValidMoves([]);
      setMoveError("Terjadi kesalahan langkah");
      setTimeout(() => setMoveError(null), 1500);
    }
  }

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    onSendMessage(chatInput);
    setChatInput('');
  };

  if (!playerColor) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-md bg-gray-900 rounded-2xl p-6 relative shadow-2xl border border-gray-700">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/40 transition-colors z-10">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">Pengaturan Catur</h2>
        
        <div className="w-full mb-8">
          <label className="text-gray-300 font-bold mb-3 flex justify-between items-center">
            <span>Tingkat Kesulitan NPC:</span>
            <span className="text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full text-sm">Level {selectedLevel}</span>
          </label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={selectedLevel} 
            onChange={(e) => setSelectedLevel(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
            <span>1 (Pemula)</span>
            <span>20 (Grandmaster)</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-4 w-full text-left">Pilih Warna Bidak:</h3>
        <div className="flex gap-4 w-full">
          <button onClick={() => setPlayerColor('w')} className="flex-1 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors shadow-lg">Putih</button>
          <button onClick={() => setPlayerColor('b')} className="flex-1 py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 border border-gray-600 transition-colors shadow-lg">Hitam</button>
        </div>
      </div>
    );
  }

  const board = game.board();

  const renderSquare = (rowIndex: number, colIndex: number) => {
    const displayRow = playerColor === 'w' ? rowIndex : 7 - rowIndex;
    const displayCol = playerColor === 'w' ? colIndex : 7 - colIndex;
    
    const squareName = `${String.fromCharCode(97 + displayCol)}${8 - displayRow}`;
    const piece = board[displayRow][displayCol];
    
    const isDark = (displayRow + displayCol) % 2 === 1;
    const bgColor = isDark ? 'bg-[#779556]' : 'bg-[#ebecd0]';
    const textColor = isDark ? 'text-[#ebecd0]' : 'text-[#779556]';
    
    const isSelected = moveFrom === squareName;
    const isNpcMoving = npcMoveFrom === squareName;
    const isLastMove = lastMove?.from === squareName || lastMove?.to === squareName;
    const isValidMove = validMoves.includes(squareName);
    
    let bgClasses = bgColor;
    if (isSelected) bgClasses = 'bg-cyan-400/80';
    else if (isLastMove) bgClasses = isDark ? 'bg-[#baca44]' : 'bg-[#f6f669]';
    
    const isBottomRow = rowIndex === 7;
    const isLeftCol = colIndex === 0;
    const rank = 8 - displayRow;
    const file = String.fromCharCode(97 + displayCol);

    return (
      <div 
        key={squareName}
        onClick={() => onSquareClick(squareName)}
        className={`relative flex items-center justify-center w-full h-full ${bgClasses} cursor-pointer hover:opacity-90`}
      >
        {isLeftCol && <span className={`absolute top-0.5 left-1 text-[8px] md:text-[10px] font-bold ${textColor} select-none pointer-events-none`}>{rank}</span>}
        {isBottomRow && <span className={`absolute bottom-0 right-1 text-[8px] md:text-[10px] font-bold ${textColor} select-none pointer-events-none`}>{file}</span>}

        {isValidMove && (
          <div className={`absolute z-10 rounded-full ${piece ? 'w-full h-full border-4 border-black/20' : 'w-[30%] h-[30%] bg-black/20'}`} />
        )}
        
        {piece && !isSelected && !isNpcMoving && (
          <span 
            className={`relative z-20 text-[clamp(2rem,10vw,3.5rem)] leading-none select-none ${
              piece.color === 'w' 
                ? 'text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]' 
                : 'text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]'
            }`}
          >
            {getPieceSymbol(piece.type)}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full md:h-[85vh] md:max-w-6xl bg-gray-900 md:rounded-2xl overflow-hidden relative shadow-2xl md:border border-gray-700 overscroll-none">
      {/* Mobile Tabs */}
      <div className="flex md:hidden w-full bg-gray-800 border-b border-gray-700 flex-shrink-0 z-20">
        <button 
          onClick={() => setMobileTab('board')}
          className={`flex-1 py-4 font-bold text-sm ${mobileTab === 'board' ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-500/10' : 'text-gray-400'}`}
        >
          Papan Catur
        </button>
        <button 
          onClick={() => setMobileTab('chat')}
          className={`flex-1 py-4 font-bold text-sm flex items-center justify-center gap-2 ${mobileTab === 'chat' ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-500/10' : 'text-gray-400'}`}
        >
          Chat
        </button>
        <button onClick={onClose} className="px-6 text-red-400 hover:bg-red-500/20 flex items-center justify-center border-l border-gray-700">
          <X size={24} />
        </button>
      </div>

      {/* Desktop Close Button */}
      <button 
        onClick={onClose}
        className="hidden md:flex absolute top-4 right-4 p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/40 transition-colors z-10"
      >
        <X size={20} />
      </button>
      
      {/* Chess Board Area */}
      <div className={`${mobileTab === 'board' ? 'flex' : 'hidden'} md:flex flex-1 flex-col items-center justify-start md:justify-center p-4 md:p-6 bg-gray-800/50 overflow-y-auto w-full h-full min-h-0`}>
        <h2 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-4">Catur vs {npcName}</h2>
        
        {/* CUSTOM CHESSBOARD */}
        <div className="w-full max-w-[min(90vw,400px)] md:max-w-[500px] flex-shrink-0 rounded-sm shadow-2xl shadow-black/50 relative aspect-square border-4 border-gray-800">
          <div className="w-full h-full grid grid-cols-8 grid-rows-8">
            {Array.from({ length: 8 }).map((_, rowIndex) => (
              Array.from({ length: 8 }).map((_, colIndex) => renderSquare(rowIndex, colIndex))
            ))}
          </div>
        </div>
        
        <div className="mt-4 w-full max-w-md">
          <div className="flex justify-between items-center mb-2">
            <div className="text-center flex-1">
              {moveError ? (
                <p className="text-red-500 font-bold animate-bounce text-sm">{moveError}</p>
              ) : isNpcThinking ? (
                <p className="text-yellow-400 animate-pulse font-bold text-sm md:text-base">NPC sedang berpikir...</p>
              ) : (
                <div className="flex flex-col items-center">
                  <p className="text-green-400 font-bold text-sm md:text-base">Giliranmu ({playerColor === 'w' ? 'Putih' : 'Hitam'})</p>
                  <p className="text-gray-400 text-[10px] md:text-xs mt-1">💡 {moveFrom ? `Pilih petak tujuan untuk ${moveFrom}` : 'Pencet bidak untuk melangkah'}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Move History Mini Log */}
          <div className="bg-black/30 rounded-lg p-2 h-16 overflow-y-auto text-[10px] text-gray-400 font-mono mb-2">
            <div className="grid grid-cols-2 gap-x-4">
              {history.map((h, i) => (
                <div key={i} className={i % 2 === 0 ? 'text-blue-300' : 'text-yellow-200'}>{h}</div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => {
              if (window.confirm("Reset permainan catur?")) {
                setGame(new Chess());
                setLastMove(null);
                setHistory([]);
                setValidMoves([]);
                setMoveFrom(null);
              }
            }}
            className="w-full py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 text-[10px] font-bold rounded-lg transition-colors uppercase tracking-wider"
          >
            Reset Permainan
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className={`${mobileTab === 'chat' ? 'flex' : 'hidden'} md:flex w-full md:w-80 bg-gray-900 flex-col border-l border-gray-700 flex-1 md:flex-none min-h-0`}>
        <div className="hidden md:block p-3 border-b border-gray-700 bg-gray-800">
          <h3 className="font-bold text-white text-sm">Chat dengan {npcName}</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-3 touch-pan-y overscroll-contain min-h-0 pb-20">
          {messages.filter(m => !m.isHidden).map((msg, idx) => (
            <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[90%] p-2.5 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-gray-700 text-gray-100 rounded-tl-sm'}`}>
                <div className="text-[10px] opacity-70 mb-0.5">{msg.role === 'user' ? 'Kamu' : npcName}</div>
                <div className="text-xs prose prose-invert max-w-none">
                  <ReactMarkdown>{msg.text.replace(/\[.*?\]/g, '')}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-700 text-gray-400 p-2.5 rounded-2xl rounded-tl-sm text-[10px] italic animate-pulse">
                {npcName} sedang mengetik...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        <div className="p-3 bg-gray-800 border-t border-gray-700 flex gap-2">
          <input 
            type="text" 
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
            placeholder="Ketik pesan..."
            className="flex-1 bg-gray-900 text-white px-3 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500 text-xs"
          />
          <button onClick={handleSendChat} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-500">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChessGame;
