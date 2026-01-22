import { useState, useEffect } from 'react';
import './App.css';

interface Zone {
  id: string;
  name: string;
  color: string;
  bgGradient: string;
}

interface Card {
  title: string;
  description: string;
  options: {
    text: string;
    consequences: string;
  }[];
}

const ZONES: Zone[] = [
  { id: 'yellow', name: 'Social Space', color: '#F4D03F', bgGradient: 'linear-gradient(135deg, #F4D03F 0%, #F39C12 100%)' },
  { id: 'blue', name: 'Info Stream', color: '#5DADE2', bgGradient: 'linear-gradient(135deg, #5DADE2 0%, #3498DB 100%)' },
  { id: 'red', name: 'Privacy Vault', color: '#EC7063', bgGradient: 'linear-gradient(135deg, #EC7063 0%, #E74C3C 100%)' },
  { id: 'green', name: 'Influence Hub', color: '#82E0AA', bgGradient: 'linear-gradient(135deg, #82E0AA 0%, #58D68D 100%)' },
  { id: 'purple', name: 'Wellbeing Zone', color: '#BB8FCE', bgGradient: 'linear-gradient(135deg, #BB8FCE 0%, #A569BD 100%)' }
];

const CARDS: Record<string, Card[]> = {
  yellow: [
    {
      title: 'Short reply feels rude',
      description: 'You answered very briefly in a group chat. Some of your friends feel ignored and disrespected.',
      options: [
        { text: 'A: Defend yourself', consequences: '-2 reputation, +1 network' },
        { text: 'B: Ignore', consequences: '+1 privacy, -2 network' },
        { text: 'C: Apologize and clarify', consequences: '+2 network, +1 reputation' }
      ]
    },
    {
      title: 'Bystanders',
      description: 'Your group at a party got filmed when people around suddenly switched to hateful song. It was posted.',
      options: [
        { text: 'A: Identify aggressors and blame online', consequences: '+2 reputation, -2 network' },
        { text: 'B: Ignore', consequences: '-1 privacy, -1 network' },
        { text: 'C: Post that you failed to intervene', consequences: '+2 reputation, -2 network' }
      ]
    },
    {
      title: 'Ghosting a friend',
      description: 'A close friend has been messaging you, but you haven\'t responded in weeks. They\'re getting worried.',
      options: [
        { text: 'A: Continue ignoring', consequences: '-3 network, +1 privacy' },
        { text: 'B: Send a brief explanation', consequences: '+1 network, +1 reputation' },
        { text: 'C: Call and apologize properly', consequences: '+3 network, +2 reputation' }
      ]
    },
    {
      title: 'Group chat drama',
      description: 'Two friends are arguing in a group chat. Others are taking sides and it\'s getting heated.',
      options: [
        { text: 'A: Take a side publicly', consequences: '+1 network, -2 reputation' },
        { text: 'B: Message both privately', consequences: '+2 network, +2 reputation' },
        { text: 'C: Leave the group', consequences: '-2 network, +2 privacy' }
      ]
    },
    {
      title: 'Oversharing online',
      description: 'You posted personal details about your relationship. Your partner feels uncomfortable with the exposure.',
      options: [
        { text: 'A: Delete and apologize', consequences: '+2 reputation, +1 privacy' },
        { text: 'B: Defend your right to share', consequences: '-2 reputation, -1 network' },
        { text: 'C: Make the post private', consequences: '+1 privacy, +1 network' }
      ]
    }
  ],
  blue: [
    {
      title: 'Viral news without context',
      description: 'You see a story that is everyone is sharing in stories. It looks important but you do not know the context.',
      options: [
        { text: 'A: Repost this into you story', consequences: '-2 reputation, +1 network' },
        { text: 'B: Check the sources', consequences: '+2 reputation, -1 network' },
        { text: 'C: Ignore', consequences: '+1 privacy, -2 network' }
      ]
    },
    {
      title: 'TikTok money glitch',
      description: 'Viral trend claims a banking "bug" offers free money. Your feed is full with people with loads of cash',
      options: [
        { text: 'A: Try it and post it', consequences: '+3 network, -3 reputation' },
        { text: 'B: Post it\'s illegal', consequences: '+2 reputation, -1 network' },
        { text: 'C: Watch people get rich', consequences: '+2 wellbeing, -1 reputation' }
      ]
    },
    {
      title: 'Deepfake celebrity video',
      description: 'A shocking video of a celebrity is going viral. It looks real but something feels off.',
      options: [
        { text: 'A: Share it immediately', consequences: '-3 reputation, +2 network' },
        { text: 'B: Research if it\'s real first', consequences: '+3 reputation, -1 network' },
        { text: 'C: Report it as fake', consequences: '+2 reputation, +1 privacy' }
      ]
    },
    {
      title: 'Conspiracy theory thread',
      description: 'Your uncle shares a conspiracy theory. Your family group chat is now debating it intensely.',
      options: [
        { text: 'A: Share fact-checking links', consequences: '+2 reputation, -2 network' },
        { text: 'B: Argue your point strongly', consequences: '-1 reputation, -3 network' },
        { text: 'C: Mute the conversation', consequences: '+2 privacy, -1 network' }
      ]
    },
    {
      title: 'Clickbait headline',
      description: 'A sensational headline about your favorite celebrity appears. You haven\'t read the article.',
      options: [
        { text: 'A: Share with friends immediately', consequences: '-2 reputation, +1 network' },
        { text: 'B: Read the full article first', consequences: '+2 reputation, 0 network' },
        { text: 'C: Check multiple sources', consequences: '+3 reputation, -1 network' }
      ]
    }
  ],
  red: [
    {
      title: 'Password leakage',
      description: 'Your group Netflix subscription is now accessible to everyone on the web as hackers post it on a forum.',
      options: [
        { text: 'A: Let everyone use it', consequences: '+2 network, -2 privacy' },
        { text: 'B: Friends must call you when they log in', consequences: '+2 privacy, -2 reputation' },
        { text: 'C: Friends must pay extra to punish traitor', consequences: '+1 privacy, -2 network' }
      ]
    },
    {
      title: 'Location access request',
      description: 'In some website or in application you were asked to give full time location access.',
      options: [
        { text: 'A: Let everyone use it', consequences: '-2 privacy' },
        { text: 'B: Do not give', consequences: '+2 privacy, -1 reputation' },
        { text: 'C: Set limit', consequences: '+2 privacy, -1 network' }
      ]
    },
    {
      title: 'Public WiFi login',
      description: 'You need to access your bank account but only public WiFi is available at the café.',
      options: [
        { text: 'A: Log in anyway, it\'s urgent', consequences: '-3 privacy, +1 network' },
        { text: 'B: Wait until you have secure connection', consequences: '+3 privacy, -1 network' },
        { text: 'C: Use mobile data instead', consequences: '+2 privacy, 0 network' }
      ]
    },
    {
      title: 'App permissions request',
      description: 'A fun filter app requests access to your contacts, camera, and microphone.',
      options: [
        { text: 'A: Grant all permissions', consequences: '-3 privacy, +2 network' },
        { text: 'B: Deny all and delete app', consequences: '+3 privacy, -1 network' },
        { text: 'C: Grant only camera access', consequences: '+1 privacy, 0 network' }
      ]
    },
    {
      title: 'Data breach notification',
      description: 'You receive an email that your data was leaked in a breach. They suggest changing your password.',
      options: [
        { text: 'A: Ignore, probably spam', consequences: '-3 privacy, 0 network' },
        { text: 'B: Change all passwords immediately', consequences: '+3 privacy, 0 network' },
        { text: 'C: Check if email is legitimate first', consequences: '+2 privacy, +1 reputation' }
      ]
    }
  ],
  green: [
    {
      title: 'Paid promotion offer',
      description: 'You are asked to advertise something online. You do not know is it honest or good.',
      options: [
        { text: 'A: Say no', consequences: '+2 privacy, -2 network' },
        { text: 'B: Accept and promote', consequences: '-2 reputation, +1 network' },
        { text: 'C: Check ad and then decide', consequences: '+1 privacy, -1 network' }
      ]
    },
    {
      title: 'Hiding negative feedback',
      description: 'You are asked to hide some negative comments online.',
      options: [
        { text: 'A: Ignore', consequences: '-1 network' },
        { text: 'B: Remove comments', consequences: '-2 reputation, +2 network' },
        { text: 'C: Say no', consequences: '+2 privacy, -2 network' }
      ]
    },
    {
      title: 'Influencer scam promotion',
      description: 'An influencer you follow is promoting a "get rich quick" scheme. It seems too good to be true.',
      options: [
        { text: 'A: Sign up through their link', consequences: '-3 reputation, -2 privacy' },
        { text: 'B: Report the post', consequences: '+3 reputation, -1 network' },
        { text: 'C: Unfollow silently', consequences: '+1 privacy, 0 network' }
      ]
    },
    {
      title: 'Fake follower offer',
      description: 'A service offers to boost your follower count by 10,000 for a small fee.',
      options: [
        { text: 'A: Buy the followers', consequences: '-2 reputation, +2 network' },
        { text: 'B: Decline and report', consequences: '+2 reputation, 0 network' },
        { text: 'C: Grow organically instead', consequences: '+3 reputation, -1 network' }
      ]
    },
    {
      title: 'Product review request',
      description: 'A company offers free products if you post a positive review, regardless of quality.',
      options: [
        { text: 'A: Accept and post positive', consequences: '-3 reputation, +1 network' },
        { text: 'B: Accept but review honestly', consequences: '+2 reputation, -1 network' },
        { text: 'C: Decline the offer', consequences: '+3 reputation, -2 network' }
      ]
    }
  ],
  purple: [
    {
      title: 'Too much screen time',
      description: 'You realised that you have been online fro a long time. Your body needs some rest.',
      options: [
        { text: 'A: Set up limits', consequences: '+2 harmony, -1 network' },
        { text: 'B: Keep scrolling', consequences: '-2 harmony' },
        { text: 'C: Take a break', consequences: '+1 harmony' }
      ]
    },
    {
      title: 'Feeling overloaded',
      description: 'You always online and immidiatly answer to every message. You notice that this affecting your mood',
      options: [
        { text: 'A: Stay active more', consequences: '-2 harmony, +1 network' },
        { text: 'B: Chose what really metters', consequences: '+2 harmony' },
        { text: 'C: Take a digital break', consequences: '+3 harmony, -2 network' }
      ]
    },
    {
      title: 'Social media comparison',
      description: 'Scrolling through feeds makes you feel your life isn\'t as exciting as others\'. You feel down.',
      options: [
        { text: 'A: Post something impressive too', consequences: '-2 harmony, +2 network' },
        { text: 'B: Remind yourself it\'s curated', consequences: '+2 harmony, 0 network' },
        { text: 'C: Take a break from social media', consequences: '+3 harmony, -1 network' }
      ]
    },
    {
      title: 'Sleep vs. scrolling',
      description: 'It\'s late at night. You know you should sleep, but your feed is so interesting.',
      options: [
        { text: 'A: Just five more minutes (repeat)', consequences: '-3 harmony, +1 network' },
        { text: 'B: Set a timer and stick to it', consequences: '+2 harmony, 0 network' },
        { text: 'C: Put phone away immediately', consequences: '+3 harmony, -1 network' }
      ]
    },
    {
      title: 'Online argument stress',
      description: 'Someone is wrong on the internet and you\'ve been arguing for an hour. You\'re getting stressed.',
      options: [
        { text: 'A: Continue until you win', consequences: '-3 harmony, -1 reputation' },
        { text: 'B: Agree to disagree', consequences: '+2 harmony, +1 reputation' },
        { text: 'C: Stop responding', consequences: '+3 harmony, -1 network' }
      ]
    }
  ]
};

function useIsMobileVertical() {
  const [isMobileVertical, setIsMobileVertical] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobileVertical(
        window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches
      );
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobileVertical;
}

export default function App() {
  const isMobileVertical = useIsMobileVertical();
  const [screen, setScreen] = useState<string>('board');
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(180);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [zoomingZone, setZoomingZone] = useState<string | null>(null);

  useEffect(() => {
    let interval: number;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const selectZone = (zone: Zone) => {
  setZoomingZone(zone.id);
  setSelectedZone(zone);

  const zoneCards = CARDS[zone.id];
    // eslint-disable-next-line react-hooks/purity
  const randomCard = zoneCards[Math.floor(Math.random() * zoneCards.length)];
  setCurrentCard(randomCard);

  // Transition to card display after the zoom animation
  setTimeout(() => {
    setScreen('card-display');
    setZoomingZone(null);
  }, 600);

  setTimeLeft(180);
  setTimerActive(false);
  setSelectedOption(null);
};

  const startDiscussion = () => {
    setTimerActive(true);
    setScreen('discussion');
  };

  const selectAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setTimerActive(false);
  };

  const revealResult = () => {
    setScreen('result');
  };

  const resetGame = () => {
    setScreen('board');
    setSelectedZone(null);
    setCurrentCard(null);
    setTimeLeft(180);
    setTimerActive(false);
    setSelectedOption(null);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const bgStyle = selectedZone && screen !== 'board'
    ? { background: selectedZone.bgGradient }
    : { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' };

  return (
  <div className="app" style={bgStyle}>
    {screen === 'board' && (
      isMobileVertical ? (
        <div className="mobile-zones">
          {ZONES.map(zone => (
            <button
              key={zone.id}
              className="mobile-zone"
              style={{ background: zone.bgGradient }}
              onClick={() => selectZone(zone)}
            >
              {zone.name}
            </button>
          ))}
        </div>
      ) : (
        <div className="board-container">
          <div className="board-header">
            <h1 className="board-title">Global Events</h1>
            <p className="board-subtitle">Select your current zone</p>
          </div>

          <div className="board-svg-container" style={{ overflow: 'hidden', position: 'relative' }}>
            <svg width="100%" height="100%" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax meet">
              <defs>
                <path id="text1" d="M 120 460 A 380 320 0 0 1 880 460" />
                <path id="text2" d="M 200 460 A 300 250 0 0 1 800 460" />
                <path id="text3" d="M 280 460 A 220 180 0 0 1 720 460" />
                <path id="text4" d="M 360 460 A 140 110 0 0 1 640 460" />
                <path id="text5" d="M 430 455 A 70 45 0 0 1 570 455" />
              </defs>

              {ZONES.map((zone, index) => {
                const BASELINE_Y = 500;
                const paths = [
                  `M 60 ${BASELINE_Y} A 440 400 0 0 1 940 ${BASELINE_Y} L 940 ${BASELINE_Y} L 60 ${BASELINE_Y} Z`,
                  `M 140 ${BASELINE_Y} A 360 330 0 0 1 860 ${BASELINE_Y} L 860 ${BASELINE_Y} L 140 ${BASELINE_Y} Z`,
                  `M 220 ${BASELINE_Y} A 280 260 0 0 1 780 ${BASELINE_Y} L 780 ${BASELINE_Y} L 220 ${BASELINE_Y} Z`,
                  `M 300 ${BASELINE_Y} A 200 190 0 0 1 700 ${BASELINE_Y} L 700 ${BASELINE_Y} L 300 ${BASELINE_Y} Z`,
                  `M 380 ${BASELINE_Y} A 120 130 0 0 1 620 ${BASELINE_Y} L 620 ${BASELINE_Y} L 380 ${BASELINE_Y} Z`
                ];

                const textPaths = ['text1', 'text2', 'text3', 'text4', 'text5'];
                const fontSizes = [
                  "clamp(18px, 3vw, 30px)",
                  "clamp(16px, 2.6vw, 26px)",
                  "clamp(14px, 2.2vw, 22px)",
                  "clamp(12px, 1.8vw, 18px)",
                  "clamp(11px, 1.6vw, 15px)"
                ];

                return (
                  <g key={zone.id}
  onClick={() => selectZone(zone)}
  style={{
    cursor: 'pointer',
    opacity: zoomingZone && zoomingZone !== zone.id ? 0.3 : 1,
    transition: 'opacity 0.5s ease'
  }}
                     >
                    <path d={paths[index]} fill={zone.color} />
                    <text fontSize={fontSizes[index]} fontWeight="800" fill="white" dominantBaseline="middle" textAnchor="middle"
                      style={{ pointerEvents: 'none', textTransform: 'uppercase', letterSpacing: '0.12em', paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.35)', strokeWidth: 2 }}>
                      <textPath href={`#${textPaths[index]}`} startOffset="50%" textAnchor="middle">
                        {zone.name}
                      </textPath>
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )
    )}

    {/* Card Display */}
    {screen === 'card-display' && currentCard && selectedZone && (
      <div className="screen-container">
        <div className="card">
          <div className="zone-badge" style={{ backgroundColor: selectedZone.color }}>
            {selectedZone.name}
          </div>
          <h2 className="card-title">{currentCard.title}</h2>
          <p className="card-description">{currentCard.description}</p>

          <div className="options-container">
            {currentCard.options.map((option, idx) => (
              <div key={idx} className="option-item" style={{ borderLeft: `4px solid ${selectedZone.color}` }}>
                {option.text}
              </div>
            ))}
          </div>

          <button className="primary-button" onClick={startDiscussion}>
            Start Discussion ({formatTime(timeLeft)})
          </button>
        </div>
      </div>
    )}

    {/* Discussion Screen */}
    {screen === 'discussion' && currentCard && selectedZone && (
      <div className="screen-container">
        <div className="card">
          <div className="timer-container">
            <div className="timer-display" style={{ color: selectedZone.color }}>{formatTime(timeLeft)}</div>
            <p className="timer-text">Discuss and choose your answer</p>
          </div>

          <h3 className="discussion-title">{currentCard.description}</h3>

          <div className="voting-options">
            {currentCard.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => selectAnswer(idx)}
                disabled={selectedOption !== null}
                className={`voting-button ${selectedOption === idx ? 'selected' : ''}`}
                style={{
                  background: selectedOption === idx ? `${selectedZone.color}55` : 'rgba(255,255,255,0.6)',
                  borderColor: selectedOption === idx ? selectedZone.color : '#e0e0e0'
                }}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}:</span>
                <span>{option.text}</span>
              </button>
            ))}
          </div>

          {selectedOption !== null && <button className="primary-button" onClick={revealResult}>Reveal Result</button>}
        </div>
      </div>
    )}

    {/* Result Screen */}
    {screen === 'result' && currentCard && selectedZone && selectedOption !== null && (
      <div className="screen-container">
        <div className="card">
          <div className="zone-badge" style={{ backgroundColor: selectedZone.color }}>
            {selectedZone.name}
          </div>

          <h2 className="card-title">{currentCard.description}</h2>

          <div className="result-container">
            <div className="choice-box" style={{ borderLeft: `6px solid ${selectedZone.color}` }}>
              <h3>Your Choice:</h3>
              <p>{currentCard.options[selectedOption].text}</p>
            </div>

            <div className="consequence-box" style={{ border: `4px solid ${selectedZone.color}`, backgroundColor: `${selectedZone.color}44` }}>
              <h3>Consequences:</h3>
              <p>{currentCard.options[selectedOption].consequences}</p>
            </div>
          </div>

          <button className="primary-button" onClick={resetGame}>Back to Board</button>
        </div>
      </div>
    )}
  </div>
);
}