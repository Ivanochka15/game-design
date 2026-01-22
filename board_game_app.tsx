import * as React from 'react';
import { useState, useEffect } from 'react';
import { Clock, Users, CheckCircle } from 'lucide-react';

const ZONES = [
  { id: 'red', name: 'Politics', color: 'bg-red-500', hoverColor: 'hover:bg-red-600' },
  { id: 'blue', name: 'Economy', color: 'bg-blue-500', hoverColor: 'hover:bg-blue-600' },
  { id: 'green', name: 'Environment', color: 'bg-green-500', hoverColor: 'hover:bg-green-600' },
  { id: 'yellow', name: 'Technology', color: 'bg-yellow-500', hoverColor: 'hover:bg-yellow-600' },
  { id: 'purple', name: 'Society', color: 'bg-purple-500', hoverColor: 'hover:bg-purple-600' }
];

const EVENTS = {
  red: [
    { title: 'Election Crisis', description: 'A disputed election threatens regional stability. How will your nation respond?', options: ['Send peacekeepers', 'Impose sanctions', 'Offer mediation', 'Stay neutral'] },
    { title: 'Border Dispute', description: 'Neighboring countries clash over territorial claims.', options: ['Military support', 'Diplomatic negotiation', 'International court', 'Close borders'] }
  ],
  blue: [
    { title: 'Market Crash', description: 'Stock markets plunge 30% in a single day. What economic policy will you implement?', options: ['Emergency stimulus', 'Raise interest rates', 'Freeze trading', 'Let market stabilize'] },
    { title: 'Trade War', description: 'Major trading partners impose tariffs on your exports.', options: ['Retaliate with tariffs', 'Seek WTO arbitration', 'Find new markets', 'Negotiate deal'] }
  ],
  green: [
    { title: 'Climate Catastrophe', description: 'Extreme weather events devastate multiple regions. What action will you take?', options: ['Emergency climate fund', 'Renewable energy push', 'Disaster relief only', 'Research investment'] },
    { title: 'Species Extinction', description: 'A critical ecosystem species faces immediate extinction.', options: ['Protected reserves', 'Captive breeding', 'Habitat restoration', 'Limited intervention'] }
  ],
  yellow: [
    { title: 'AI Breakthrough', description: 'A powerful new AI system raises ethical and security concerns.', options: ['Strict regulation', 'Open development', 'Military application', 'International treaty'] },
    { title: 'Cyber Attack', description: 'Critical infrastructure is targeted by sophisticated hackers.', options: ['Counter-attack', 'Strengthen defenses', 'International coalition', 'Offline backup systems'] }
  ],
  purple: [
    { title: 'Refugee Crisis', description: 'Millions flee conflict and seek asylum in your region.', options: ['Open borders', 'Refugee camps', 'Selective admission', 'Financial aid only'] },
    { title: 'Education Reform', description: 'Youth unemployment reaches record highs.', options: ['Free university', 'Vocational training', 'Tech bootcamps', 'Apprenticeships'] }
  ]
};

export default function GlobalEventsGame() {
  const [screen, setScreen] = useState('zone-select');
  const [selectedZone, setSelectedZone] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [timeLeft, setTimeLeft] = useState(180);
  const [timerActive, setTimerActive] = useState(false);
  const [votes, setVotes] = useState({});
  const [hasVoted, setHasVoted] = useState(false);
  const [votingClosed, setVotingClosed] = useState(false);

  useEffect(() => {
    let interval;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      setScreen('voting');
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const selectZone = (zone) => {
    const zoneEvents = EVENTS[zone.id];
    const randomEvent = zoneEvents[Math.floor(Math.random() * zoneEvents.length)];
    
    setSelectedZone(zone);
    setCurrentEvent(randomEvent);
    setScreen('event-card');
  };

  const startTimer = () => {
    setTimerActive(true);
    setScreen('discussion');
  };

  const castVote = (option) => {
    setVotes(prev => ({
      ...prev,
      [option]: (prev[option] || 0) + 1
    }));
    setHasVoted(true);
  };

  const finishVoting = () => {
    setVotingClosed(true);
    setScreen('results');
  };

  const resetGame = () => {
    setScreen('zone-select');
    setSelectedZone(null);
    setCurrentEvent(null);
    setTimeLeft(180);
    setTimerActive(false);
    setVotes({});
    setHasVoted(false);
    setVotingClosed(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Global Events
          </h1>
          <p className="text-slate-400 text-lg">Educational Board Game Companion</p>
        </header>

        {screen === 'zone-select' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-center mb-8">Select a Learning Zone</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {ZONES.map(zone => (
                <button
                  key={zone.id}
                  onClick={() => selectZone(zone)}
                  className={`${zone.color} ${zone.hoverColor} p-8 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95`}
                >
                  <div className="text-2xl font-bold">{zone.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === 'event-card' && currentEvent && (
          <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700">
            <div className={`inline-block px-4 py-2 rounded-full ${selectedZone.color} mb-6`}>
              {selectedZone.name}
            </div>
            <h2 className="text-3xl font-bold mb-4">{currentEvent.title}</h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">{currentEvent.description}</p>
            
            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-semibold text-slate-200">Options to Consider:</h3>
              <ul className="space-y-2">
                {currentEvent.options.map((option, idx) => (
                  <li key={idx} className="flex items-center text-slate-300">
                    <span className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3 text-sm font-semibold">
                      {idx + 1}
                    </span>
                    {option}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={startTimer}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 py-4 rounded-xl font-semibold text-lg transition transform hover:scale-105"
            >
              Start Discussion Timer
            </button>
          </div>
        )}

        {screen === 'discussion' && (
          <div className="bg-slate-800 rounded-2xl p-12 shadow-2xl border border-slate-700 text-center">
            <Clock className="w-24 h-24 mx-auto mb-6 text-blue-400" />
            <h2 className="text-4xl font-bold mb-4">Discussion Time</h2>
            <div className="text-8xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xl text-slate-300 mb-6">Discuss the options with your team</p>
            <div className="bg-slate-700 rounded-xl p-4">
              <p className="text-sm text-slate-400">Voting will begin when the timer reaches 0:00</p>
            </div>
          </div>
        )}

        {screen === 'voting' && currentEvent && (
          <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-8 h-8 mr-3 text-purple-400" />
              <h2 className="text-3xl font-bold">Anonymous Voting</h2>
            </div>
            
            <p className="text-center text-slate-300 mb-8 text-lg">
              Cast your vote for: <span className="font-semibold text-white">{currentEvent.title}</span>
            </p>

            <div className="grid gap-4 mb-8">
              {currentEvent.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => castVote(option)}
                  disabled={hasVoted}
                  className={`p-6 rounded-xl text-left transition transform ${
                    hasVoted 
                      ? 'bg-slate-700 cursor-not-allowed opacity-50' 
                      : 'bg-slate-700 hover:bg-slate-600 hover:scale-102'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center mr-4 font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-lg">{option}</span>
                    </div>
                    {hasVoted && votes[option] > 0 && (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {hasVoted && (
              <div className="space-y-4">
                <p className="text-center text-green-400 font-semibold">✓ Vote recorded</p>
                <button
                  onClick={finishVoting}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 py-4 rounded-xl font-semibold text-lg transition"
                >
                  Show Results
                </button>
              </div>
            )}
          </div>
        )}

        {screen === 'results' && currentEvent && (
          <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700">
            <h2 className="text-3xl font-bold text-center mb-8">Voting Results</h2>
            
            <div className="space-y-4 mb-8">
              {currentEvent.options.map((option, idx) => {
                const voteCount = votes[option] || 0;
                const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
                const percentage = totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0;
                const isWinner = voteCount === Math.max(...Object.values(votes));

                return (
                  <div key={idx} className={`p-4 rounded-xl ${isWinner && voteCount > 0 ? 'bg-gradient-to-r from-green-900 to-emerald-900 border-2 border-green-500' : 'bg-slate-700'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">{option}</span>
                      <span className="text-2xl font-bold">{voteCount} votes</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${isWinner && voteCount > 0 ? 'bg-green-500' : 'bg-blue-500'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="text-right text-sm text-slate-400 mt-1">{percentage}%</div>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-r from-green-900 to-emerald-900 border-2 border-green-500 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-2">Winning Decision</h3>
              <p className="text-lg">{currentEvent.options[Object.values(votes).indexOf(Math.max(...Object.values(votes)))]}</p>
            </div>

            <button
              onClick={resetGame}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 py-4 rounded-xl font-semibold text-lg transition"
            >
              New Global Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
}